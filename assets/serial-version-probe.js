// Bound every USB operation, including writes and stream cleanup, not only reads.
export async function probeSerialVersion(port, command, parse, {timeoutMs = 15000, cleanupMs = 3000} = {}) {
  let reader, writer;
  const deadline = Date.now() + timeoutMs;
  const bounded = async (operation, ms, stage) => {
    let timer;
    try {
      return await Promise.race([operation, new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`USB_PROBE_${stage}_TIMEOUT`)), ms);
      })]);
    } finally { clearTimeout(timer); }
  };
  const untilDeadline = (operation, stage) => bounded(operation, Math.max(1, deadline - Date.now()), stage);
  try {
    writer = port.writable.getWriter();
    await untilDeadline(writer.write(new TextEncoder().encode(command)), 'WRITE');
    writer.releaseLock();
    writer = null;
    reader = port.readable.getReader();
    const decoder = new TextDecoder();
    let buffered = '';
    while (true) {
      let next;
      try { next = await untilDeadline(reader.read(), 'READ'); }
      catch (error) {
        // A silent factory image is not proof of an empty board.
        if (error.message === 'USB_PROBE_READ_TIMEOUT') return null;
        throw error;
      }
      if (next.done) return null;
      buffered += decoder.decode(next.value, {stream: true});
      const lines = buffered.split(/\r?\n/);
      buffered = lines.pop() || '';
      for (const line of lines) {
        const report = parse(line);
        if (report) return report;
      }
      if (buffered.length > 4096) buffered = buffered.slice(-4096);
    }
  } catch (error) {
    // An unresponsive app is unknown, not necessarily a new/empty board.
    // Cleanup must still succeed before the caller may offer factory confirmation.
    if (error.message === 'USB_PROBE_WRITE_TIMEOUT') return null;
    throw error;
  } finally {
    if (reader) {
      await bounded(reader.cancel(), cleanupMs, 'CANCEL');
      reader.releaseLock();
    }
    if (writer) {
      await bounded(writer.abort(), cleanupMs, 'ABORT');
      writer.releaseLock();
    }
    await bounded(port.close(), cleanupMs, 'CLOSE');
    await bounded(port.open({baudRate: 115200, bufferSize: 8192}), cleanupMs, 'OPEN');
  }
}
