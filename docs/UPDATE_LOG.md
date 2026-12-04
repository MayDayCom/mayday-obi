## 2026-12-04 · 교체 대상 확인 후 USB 업데이트 / Confirm the firmware being replaced

- 배포: **OBI v1.11a · 빌드 2026.12.04-1346**. 로컬 최신 빌드의 일반 BIN과 최초 설치·복구 BIN을 함께 확인했습니다. 버전 번호는 올리지 않습니다.
- 설치 전에 실제로 **교체될 파티션의 프로그램·버전**을 보여주고 사용자 확인 후 업데이트합니다. 현재 실행 중인 펌웨어를 교체 대상으로 오인하지 않도록 구분합니다.
- `app1 · DESKGEAR v1.00m`처럼 파티션부터 표시하고 값을 오른쪽 정렬합니다. 정보가 없거나 빈 슬롯이어도 저장 위치와 교체 경고를 표시한 뒤 일반 USB 업데이트를 허용합니다.
- OBI↔Deskgear 교체를 지원합니다. 구형 수신 펌웨어는 현재 실행 중인 제품의 이 수정 빌드로 한 번 업데이트한 뒤 다른 제품을 받을 수 있습니다.
- Shows the actual target-slot product/version before writing and requires user confirmation. Running firmware is shown separately; slot-first values are right aligned. Unknown target metadata does not block supported app-only USB updates.
- Both BINs match the latest local build. Version number retained. Cross-product receivers require one same-product migration update on legacy firmware. Hardware cross-install remains unverified.

| File | SHA-256 |
| --- | --- |
| firmware.bin | `2f8d7baee493e18007f948d7b3abf95dc6aa667f0b7f1ab6b2277b831d153c45` |
| firmware.factory.bin | `07e29e8059804076eec5441c6ed4bbe254cf6e4b1b12154141884c5905e5c386` |


