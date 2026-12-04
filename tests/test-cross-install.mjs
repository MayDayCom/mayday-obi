import fs from 'node:fs';
import assert from 'node:assert/strict';
const file=fs.existsSync('assets/usb-ota-client.js') ? 'assets/usb-ota-client.js' : 'site/assets/deskgear-transfer.js';
const {stageUsbFirmware}=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync(file,'utf8')).toString('base64'));
const encoder=new TextEncoder(), decoder=new TextDecoder();
function fakePort(prefix, release, badVersion=false) {
  const queue=[],writes=[];
  let waiter;
  const emit=line=>{const item={value:encoder.encode(line+'\n'),done:false}; if(waiter){const resolve=waiter;waiter=null;resolve(item);}else queue.push(item);};
  return {writes, readable:{getReader:()=>({read:()=>queue.length?Promise.resolve(queue.shift()):new Promise(resolve=>waiter=resolve),cancel:async()=>{},releaseLock(){}})},
    writable:{getWriter:()=>({write:async bytes=>{
      const line=decoder.decode(bytes); writes.push(line.split('\n')[0]);
      assert(line.startsWith(prefix+'_OTA'));
      if(line.startsWith(prefix+'_OTA_BEGIN')) {assert.match(line,/SHA256=[a-f0-9]{64}/);emit(`${prefix}_OTA|READY|TARGET=app1|SIZE=${release.appBytes.length}|CHUNK=128|AUTO_BOOT=1`);}
      else if(line.startsWith(prefix+'_OTA_DATA')) {const m=line.match(/OFFSET=(\d+)\|SIZE=(\d+)/);emit(`${prefix}_OTA|ACK=${Number(m[1])+Number(m[2])}`);}
      else if(line.startsWith(prefix+'_OTA_END_AUTO')) {emit(`${prefix}_OTA|STAGED|TARGET=app1|APP=${badVersion?'v0.0x':release.version}|FW=${release.build}\n${prefix}_OTA|REBOOTING`);}
    },releaseLock(){}})}, close:async()=>{},open:async()=>{}};
}
for(const product of ['OBI','DESKGEAR']) for(const running of ['OBI','DESKGEAR']) {
  const release={product,version:product==='OBI'?'v1.11a':'v1.00o',build:'2026.12.04-1300',appBytes:new Uint8Array(256)};
  const prefix=running==='OBI'?'MAYDAY':'DGEARX';
  const device={usbOta:true,crossOta:true,product:running,protocol:prefix,running:'app0',target:'app1',size:6553600};
  const port=fakePort(prefix,release);
  const result=await stageUsbFirmware(port,release,device,()=>{},{autoRestart:true});
  assert.equal(result.rebooting,true); assert(port.writes.some(s=>s.startsWith(prefix+'_OTA_DATA')));
  if(running!==product) {
    const legacy=fakePort(prefix,release);
    await assert.rejects(stageUsbFirmware(legacy,release,{...device,crossOta:false},()=>{},{autoRestart:true}),/USB_CROSS_UPGRADE_REQUIRED/);
    assert.equal(legacy.writes.length,0,'Legacy receiver must not erase a slot before migration');
  }
  const invalid=fakePort(prefix,release,true);
  await assert.rejects(stageUsbFirmware(invalid,release,device,()=>{},{autoRestart:true}),/USB_STAGED_MISMATCH/);
}
console.log('Cross/same-product transfers, legacy preflight and staged metadata checks passed');
