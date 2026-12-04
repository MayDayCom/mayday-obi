class SerialUpdateSession {
  constructor(port, prefix) {
    this.prefix = prefix;
    this.port = port;
    this.reader = port.readable.getReader();
    this.writer = port.writable.getWriter();
    this.decoder = new TextDecoder();
    this.buffer = '';
    this.lines = [];
  }
  async write(data) {
    await this.writer.write(typeof data === 'string' ? new TextEncoder().encode(data + '\n') : data);
  }
  async response(matches, timeout = 15000) {
    const deadline = Date.now() + timeout;
    while (true) {
      while (this.lines.length) {
        const line = this.lines.shift();
        if (line.startsWith(this.prefix + '_OTA|ERROR=')) throw new Error(line.slice(17));
        if (matches(line)) return line;
      }
      let timer;
      let next;
      try {
        next = await Promise.race([
          this.reader.read(),
          new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('USB_TIMEOUT')), Math.max(0, deadline - Date.now())); })
        ]);
      } finally { clearTimeout(timer); }
      if (next.done) throw new Error('USB_DISCONNECTED');
      this.buffer += this.decoder.decode(next.value, {stream: true});
      const lines = this.buffer.split(/\r?\n/);
      this.buffer = (lines.pop() || '').slice(-4096);
      this.lines.push(...lines.filter(line => line.startsWith(this.prefix + '_OTA|')));
      if (this.lines.length > 32) throw new Error('USB_PROTOCOL');
    }
  }
  async release(reopen = true) {
    try { await this.reader.cancel(); } catch {}
    this.reader.releaseLock();
    this.writer.releaseLock();
    if (reopen) {
      await this.port.close();
      await this.port.open({baudRate: 115200, bufferSize: 8192});
    }
  }
}
const fields = line => Object.fromEntries(line.split('|').slice(2).map(part => {
  const at = part.indexOf('=');
  return [part.slice(0, at), part.slice(at + 1)];
}));

export async function stageUsbFirmware(port, release, device, progress = () => {}, options = {}) {
  if (!device.usbOta || !device.target || device.running === device.target ||
      !release.appBytes || release.appBytes.length > device.size || !release.build) {
    throw new Error('USB_UPDATE_UNSUPPORTED');
  }
  const incomingProduct = release.product || 'OBI';
  if (device.product && device.product !== incomingProduct && !device.crossOta) throw new Error('USB_CROSS_UPGRADE_REQUIRED');
  const prefix = device.protocol || (device.product === 'DESKGEAR' ? 'DGEARX' : 'MAYDAY');
  const bytes = release.appBytes;
  progress(null, {phase: 'hashing', sent: 0, total: bytes.length});
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const sha256 = [...hash].map(value => value.toString(16).padStart(2, '0')).join('');
  const session = new SerialUpdateSession(port, prefix);
  let boundary = true;
  let stagedComplete = false;
  let wantsDevicePrompt = !!device.devicePrompt;
  let rebooting = false;
  try {
    progress(null, {phase: 'preparing', sent: 0, total: bytes.length});
    await session.write(prefix + '_OTA_BEGIN|SIZE=' + bytes.length + '|SHA256=' + sha256 +
      '|APP=' + release.version + '|FW=' + release.build);
    const ready = fields(await session.response(line => line.startsWith(prefix + '_OTA|READY|'), 30000));
    if (ready.TARGET !== device.target || Number(ready.SIZE) !== bytes.length) throw new Error('USB_TARGET_CHANGED');
    const advertisedChunk = Number(ready.CHUNK || device.chunkSize || 128);
    if (!Number.isInteger(advertisedChunk) || advertisedChunk < 1 || advertisedChunk > 4096) throw new Error('USB_CHUNK_INVALID');
    const chunkSize = Math.min(advertisedChunk, 4096);
    const encoder = new TextEncoder();
    let lastProgressAt = 0;
    wantsDevicePrompt = wantsDevicePrompt || ready.DEVICE_PROMPT === '1';
    for (let offset = 0; offset < bytes.length;) {
      const chunk = bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length));
      boundary = false;
      const header = encoder.encode(prefix + '_OTA_DATA|OFFSET=' + offset + '|SIZE=' + chunk.length + '\n');
      const packet = new Uint8Array(header.length + chunk.length);
      packet.set(header);
      packet.set(chunk, header.length);
      await session.write(packet);
      const ack = await session.response(line => line.startsWith(prefix + '_OTA|ACK='));
      offset += chunk.length;
      if (Number(ack.slice((prefix + '_OTA|ACK=').length)) !== offset) throw new Error('USB_ACK_MISMATCH');
      boundary = true;
      const now = Date.now();
      if (offset === bytes.length || now - lastProgressAt >= 100) {
        lastProgressAt = now;
        progress(Math.round(offset * 1000 / bytes.length) / 10,
          {phase: 'writing', sent: offset, total: bytes.length});
      }
    }
    progress(null, {phase: 'verifying', sent: bytes.length, total: bytes.length});
    const deviceAutoBoot = options.autoRestart && ready.AUTO_BOOT === '1';
    await session.write(deviceAutoBoot ? prefix + '_OTA_END_AUTO' : prefix + '_OTA_END');
    const staged = fields(await session.response(line => line.startsWith(prefix + '_OTA|STAGED|'), 30000));
    if (staged.TARGET !== device.target || staged.APP !== release.version || staged.FW !== release.build) {
      throw new Error('USB_STAGED_MISMATCH');
    }
    stagedComplete = true;
    if (options.autoRestart) {
      if (!deviceAutoBoot) await session.write(prefix + '_OTA_BOOT');
      await session.response(line => line === prefix + '_OTA|REBOOTING');
      rebooting = true;
    }
    return {...staged, devicePrompt: wantsDevicePrompt, rebooting};
  } catch (error) {
    if (boundary) {
      try { await session.write(prefix + '_OTA_ABORT'); } catch {}
    }
    throw error;
  } finally {
    await session.release(!(stagedComplete && (wantsDevicePrompt || options.autoRestart)));
  }
}
export async function decideUsbFirmware(port, reboot) {
  const session = new SerialUpdateSession(port, prefix);
  let confirmed = false;
  try {
    await session.write(reboot ? prefix + '_OTA_BOOT' : prefix + '_OTA_DEFER');
    const expected = reboot ? prefix + '_OTA|REBOOTING' : prefix + '_OTA|DEFERRED';
    await session.response(line => line === expected);
    confirmed = true;
  } finally {
    await session.release(!confirmed);
  }
}
