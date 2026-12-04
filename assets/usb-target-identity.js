export function firmwareName(product) {
  if (product === 'OBI' || product === 'MAYDAY_OBI') return 'MAYDAY_OBI';
  if (['DESKGEAR', 'PXL', 'DESK_GEAR', 'MAYDAY_DESK'].includes(product)) return 'MAYDAY_DESK';
  return product;
}

// The running image is retained. Only TARGET_* describes what will be replaced.
export function targetIdentity(info) {
  return {
    targetState: info.TARGET_STATE || '', targetProduct: info.TARGET_PRODUCT || '',
    targetApp: info.TARGET_APP || '', targetBuild: info.TARGET_FW || ''
  };
}

export function targetPanel(device, product, webVersion, compare, t) {
  const known = device?.targetState === 'KNOWN' && !!device.targetApp &&
    ['OBI', 'DESKGEAR'].includes(device.targetProduct);
  const empty = device?.targetState === 'EMPTY';
  const identified = known || empty;
  const different = known && device.targetProduct !== product;
  const order = known && !different ? compare(device.targetApp, webVersion) : null;
  const unavailable = t('확인할 수 없음', 'Unavailable');
  const slot = device?.target || unavailable;
  const target = known ? `${firmwareName(device.targetProduct)} ${device.targetApp}` :
    empty ? t('부팅 가능한 펌웨어 없음', 'No bootable firmware') : unavailable;
  const rows = [
    [t('설치할 펌웨어', 'Firmware to install'), `${firmwareName(product)} ${webVersion}`],
    [t('교체될 펌웨어', 'Firmware to replace'), `${slot} · ${target}`],
    [t('유지될 펌웨어', 'Firmware to keep'), device ?
      `${device.running || unavailable} · ${firmwareName(device.product || 'OBI')} ${device.app}` : unavailable]
  ];
  const note = !identified
    ? t(`${slot}의 기존 펌웨어 버전은 확인할 수 없습니다. 비어 있는 파티션일 수도 있습니다. 계속하면 ${slot}에 ${firmwareName(product)} ${webVersion}를 저장하며, 기존 내용이 있으면 교체됩니다.`, `The existing firmware version on ${slot} is unknown; the partition may be empty. Continuing writes ${firmwareName(product)} ${webVersion} to ${slot} and replaces any existing contents.`)
    : different
      ? t(`${slot}의 ${target}가 ${firmwareName(product)} ${webVersion}로 교체됩니다. 기존 ${firmwareName(device.targetProduct)}는 삭제됩니다.`, `${target} on ${slot} will be replaced by ${firmwareName(product)} ${webVersion}. The existing ${firmwareName(device.targetProduct)} will be removed.`)
      : empty
        ? t(`${slot}에 ${firmwareName(product)} ${webVersion}를 설치합니다.`, `${firmwareName(product)} ${webVersion} will be installed on ${slot}.`)
        : order === 0
          ? t('교체 대상과 같은 버전입니다. 다시 설치하시겠습니까?', 'The target already has this version. Reinstall?')
          : order > 0
            ? t('교체 대상의 버전이 더 높습니다. 이전 버전으로 교체하시겠습니까?', 'The target has a newer version. Replace it with the older version?')
            : order === null
              ? t('교체 대상의 버전 순서를 확인할 수 없습니다. 계속하시겠습니까?', 'The target version order is unknown. Continue?')
              : t('교체 대상보다 새 버전입니다.', 'A newer version than the target is available.');
  return {rows, note, identified, canUpdate: !!device?.usbOta, needsDecision: different || order === null || order >= 0};
}
