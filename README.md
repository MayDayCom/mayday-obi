# MAYDAY OBI

## 2026-12-15 · 설치 페이지 개편 / Installation page refresh

- 한글·영문 상단 메뉴를 왼쪽에 모으고 제품 전환 옆에 언어 선택을 배치했습니다. OBI 실물 사진과 예시 측정값을 강조하고 보드 전후면 사진, 통신 및 전원 배선도 확대 보기를 추가했습니다.
- Inspect the device photo, example readings, board photos and wiring diagrams in the new layout. Firmware **v1.11a** and the USB installer are unchanged.
- [변경 내역·검증·복원 / Verification and rollback](docs/web-20261215.md)

## 2026-12-06 · 홈페이지 디자인 적용 / Website redesign

- Deskgear 소개 위치를 지원 BMS 참고 바로 위로 조정하고 주변 배선 안내/BMS 영역과 간격을 맞췄습니다. / Positioned the Deskgear card immediately before supported BMS references and aligned its spacing with the surrounding hardware content.

- Deskgear 소개를 설치 영역에서 본문 맨 아래(푸터 위)로 옮기고 기존 자리의 여백을 정리했습니다. 한글·영문에 동일하게 적용했습니다. / Moved the Deskgear feature card out of the installer to the end of the page before the footer, with spacing adjusted in both languages.

- 반복된 제품 이름과 기존 Wi-Fi 전환 안내를 정리했습니다. 설치·최초 복구·다운로드·보드/배선·지원 BMS·집계 기능은 유지합니다. / Removed the repeated product label and obsolete Wi-Fi switching note while keeping installation, recovery, downloads, wiring, compatibility and counters.

- PC 구도를 재정리했습니다. 메뉴를 한 줄로 통합하고 제목·이미지·섹션 간격을 조정했습니다. USB 설치 조작과 업데이트 기록을 나누어 빈 왼쪽 열을 제거했으며, 세로로 긴 데스크톱 보기에서는 한 열로 표시합니다. / Rebalanced desktop typography, imagery and spacing; combined desktop navigation and separated installation controls from update history. Tall portrait desktop viewports use a single-column layout.

- 첫 화면의 브라우저 높이 강제 채움을 제거했습니다. PC와 모바일 데스크톱 보기에서 화면이 세로로 길어도 과도한 빈 공간이 생기지 않습니다. / Removed viewport-height hero sizing to prevent excessive whitespace on tall desktop viewports and mobile desktop mode.

- 승인한 OBI·DESK 미리보기 디자인을 한글·영문 홈페이지에 적용했습니다. 공통 로고·제품 이동·메뉴·폰트를 정리하고 불필요한 대각선 화살표와 모호한 홍보 문구를 제거했습니다.
- 기존 USB 업데이트·새 보드 최초 설치/복구·BIN 다운로드·버전 표시·설치 집계·방문 카운터를 유지합니다. 기존 설치 및 통신 JavaScript와 BIN 파일은 변경하지 않았습니다.
- OBI의 보드 사진·구매 링크·통신/전원 배선도·지원 BMS·출처와 DESK의 30개 테마 화면·설정 예시·Wi-Fi 전환 안내·업데이트 기록을 유지했습니다. DESK의 PXL/화면 선택은 실제 화면 이미지를 변경합니다.
- 수정 전 두 저장소의 전체 파일과 Git 이력을 ZIP으로 백업하고 각 파일의 SHA-256과 압축 무결성을 검증했습니다. PC·모바일 렌더링, 페이지 링크/ID 보존, 테마 선택 조합 및 기존 USB 테스트를 확인했습니다. 이번 작업은 웹페이지 변경이며 실제 USB 플래시는 수행하지 않았습니다.

Applied the approved website design to Korean and English pages while preserving installation, recovery, downloads, firmware versions, counters, wiring, compatibility, credits and update history. Deskgear keeps all 30 screenshots and adds interactive PXL/screen selection. Existing installer modules and firmware binaries are unchanged. Full repository backups, content/asset checks, responsive rendering, theme-selection checks and existing USB regression tests completed; no device was flashed during this website update.

## 2026-12-04 · 펌웨어 표시 이름 / Firmware display names

- 설치할·교체될·유지될 펌웨어 이름을 `MAYDAY_OBI`, `MAYDAY_DESK`로 통일했습니다. 파티션 우선 표기, 오른쪽 정렬, 실제 버전은 유지합니다.
- Both language dialogs use MAYDAY_OBI / MAYDAY_DESK in firmware rows and replacement notices. Internal product IDs, USB commands and firmware BINs are unchanged.


## 2026-12-04 · 교체 대상 확인 후 USB 업데이트 / Confirm the firmware being replaced

**[MAYDAY OBI 홈페이지 바로가기](https://maydaycom.github.io/mayday-obi/)** · [배터리스트 메이데이 YouTube](https://www.youtube.com/@batterist_mayday)

- 배포: **OBI v1.11a · 빌드 2026.12.04-1346**. 로컬 최신 빌드의 일반 BIN과 최초 설치·복구 BIN을 함께 확인했습니다. 버전 번호는 올리지 않습니다.
- 설치 전에 실제로 **교체될 파티션의 프로그램·버전**을 보여주고 사용자 확인 후 업데이트합니다. 현재 실행 중인 펌웨어를 교체 대상으로 오인하지 않도록 구분합니다.
- `app1 · DESKGEAR v1.00m`처럼 파티션부터 표시하고 값을 오른쪽 정렬합니다. 정보가 없거나 빈 슬롯이어도 저장 위치와 교체 경고를 표시한 뒤 일반 USB 업데이트를 허용합니다.
- OBI↔Deskgear 교체를 지원합니다. 구형 수신 펌웨어는 현재 실행 중인 제품의 이 수정 빌드로 한 번 업데이트한 뒤 다른 제품을 받을 수 있습니다.
- Shows the actual target-slot product/version before writing and requires user confirmation. Running firmware is shown separately; slot-first values are right aligned. Unknown target metadata does not block supported app-only USB updates.
- Both BINs match the latest local build. Version number retained. Cross-product receivers require one same-product migration update on legacy firmware. Hardware cross-install remains unverified.

## 2026-12-04 · 펌웨어 표시 정렬 / Firmware row alignment

- 교체·유지 펌웨어를 `app1 · DESKGEAR v1.00m`처럼 파티션부터 표기하고 값 전체를 오른쪽 정렬했습니다. 실제 버전 번호는 유지합니다.
- Target and retained firmware rows show slot first, with right-aligned values and tabular numerals in both languages.


## 2026-12-04 · OBI ↔ Deskgear USB 교체 / Cross-product USB installation

- 실행 중인 제품에 맞는 MAYDAY/DGEARX USB 명령을 자동 선택합니다. 설치 페이지의 제품과 실행 제품이 달라도 전송할 수 있습니다.
- 수신 펌웨어는 검증된 OBI/PXL 이미지를 모두 허용합니다. 전송 해시, 이미지 유효성, 같은 보드 메타데이터, 버전·빌드 확인은 유지합니다.
- 대상 슬롯의 기존 프로그램 종류나 버전은 교체를 막는 조건이 아닙니다. 교체 대상과 삭제 경고를 표시하고 사용자 확인 후 진행합니다.
- 이전 수신 펌웨어는 다른 제품을 최종 검증에서 거부하므로 USB_CROSS 지원이 없으면 쓰기를 시작하기 전에 수신 펌웨어 업데이트를 안내합니다. 해당 제품을 이번 빌드로 한 번 업데이트하면 상호 교체할 수 있습니다.
- Automatically uses the running receiver protocol. Updated receivers accept both validated OBI and Deskgear app images; the inactive slot is the only write destination. Legacy cross-install is stopped before any write, with a link to update the running product once.
- Simulation covers both protocols, both incoming products, legacy preflight (zero writes), and metadata mismatch. Hardware cross-install has not been tested. Firmware version numbers remain unchanged.


## 2026-12-04 · USB 업데이트 대상 정보 및 기존 기기 호환 수정

- 대상 버전 미확인·메타데이터 없음은 USB 업데이트를 막는 조건에서 제외했습니다. USB OTA 지원과 서로 다른 실행/대상 슬롯, 저장 공간을 확인하면 일반 BIN 저장을 허용합니다.
- 대상 정보가 없으면 app0/app1 위치와 기존 내용 교체 경고를 표시하고 확인 후 진행합니다. 미확인을 빈 파티션으로 단정하거나 통합 설치로 자동 전환하지 않습니다.
- 대상 정보 조회가 포함된 실제 수정 빌드의 firmware.bin / firmware.factory.bin을 함께 배포합니다. 버전 번호는 OBI v1.11a / Deskgear v1.00o를 유지합니다.
- Primary USB install offers factory confirmation for a silent app only after successful bounded serial cleanup. Unknown does not mean empty; a recognized USB OTA app uses the app-only path even when TARGET_* is absent.
- The paired firmware binaries now include target-slot identity reporting. Old release assets are preserved. No hardware flashing performed.


## 2026-12-04 · 출고 보드 최초 설치 연결 / Factory board connection

- 최초 설치·복구 버튼을 황금색 배경과 테두리로 강조하고 가로·세로 여백을 확보했습니다. 모바일에서는 전체 너비로 배치해 글자가 테두리에 붙거나 잘리지 않도록 합니다. 한글·영문 공통 적용.
- 새 보드 최초 설치·복구 버튼은 기존 펌웨어 조회를 건너뛰고 ESP Web Tools 통합 설치로 연결합니다. 설치·삭제 확인은 유지합니다.
- 일반 USB 업데이트의 쓰기·읽기·스트림 정리·포트 재연결에 제한 시간을 적용해 무한 연결 대기를 방지합니다. 기존 파티션 정보 확인 절차는 유지합니다.
- 기존 사용자 업데이트와 최초 설치를 분리합니다.
- First install / recovery bypasses app version probing and uses ESP Web Tools for the combined image. Confirmation and erase choices remain explicit. All normal version probe stages are bounded.


## 2026-12-03 · USB 업데이트 대상 표시 / USB update target identity

- 설치창에서 실제 교체 대상 파티션의 프로그램·버전과 유지되는 실행 파티션을 구분합니다.
- 버전 비교는 교체 대상과 같은 프로그램끼리만 수행합니다. 다른 프로그램이면 삭제·교체를 명시합니다.
- 구형 기기가 대상 정보를 보내지 않으면 실행 버전을 대신 표시하지 않습니다. 대상 슬롯이 확인되면 경고 후 일반 USB 저장을 허용하며, 최초 설치로 자동 전환하지 않습니다.
- Shows the actual inactive-slot product/version separately from the running firmware that is retained. Compares versions only for the same product and explicitly warns about replacing another product.
- Requires the matching firmware-side TARGET_* response. Legacy responses never substitute the running version; supported USB OTA may proceed after warning about unknown target contents.
- Firmware source patch is archived in docs/firmware-patches/2026-12-03-usb-target-version.patch. Firmware version numbers and write destinations are unchanged.


**마끼다 LXT 배터리 진단용 ESP32-S3 3.5인치 터치스크린 프로젝트**

**[MAYDAY OBI 홈페이지 바로가기](https://maydaycom.github.io/mayday-obi/)** · [배터리스트 메이데이 YouTube](https://www.youtube.com/@batterist_mayday)

같은 보드의 탁상 디스플레이 펌웨어 **[Mayday Deskgear](https://maydaycom.github.io/mayday-deskgear/)**는 **OBI v1.10w 이상**으로 업데이트한 뒤 Wi-Fi 업데이트로 반대편 슬롯에 설치하고 OBI와 전환할 수 있습니다. English: Update OBI to v1.10w or newer before installing Deskgear over Wi-Fi. [English guide](https://maydaycom.github.io/mayday-deskgear/en/)

![ESP32-S3에서 실행 중인 MAYDAY OBI v1.10c](assets/mayday-obi-running-v1.10c.jpg)

## 2026-11-30 · Deskgear 소개 개선 / Deskgear feature card

- 펌웨어 설치 영역 아래에 독립된 Deskgear 소개 카드와 PXL4 ORBIT·PXL5 GLASS 화면을 배치했습니다.
- Added a dedicated Deskgear feature card with the new ORBIT and GLASS display previews in both languages.

## 2026-11-12 · 홈페이지 화면 개선 / Homepage design update

- 첫 화면의 반복 문구와 여백을 줄이고 **USB로 설치** 버튼을 눈에 잘 띄게 배치했습니다.
- USB 설치 절차, 주의사항, 확인 체크박스를 한곳에 정리했습니다. 보드 구매처와 마끼다 통신단자 링크는 연한 녹색 버튼으로 표시합니다.
- Reduced repeated copy and spacing on the homepage and made **Install over USB** the primary action.
- Grouped the installation steps, precautions, and confirmation checkbox. The board and Makita connector links use pale green buttons.

[화면 변경 커밋 / Design commit](https://github.com/MayDayCom/mayday-obi/commit/2a69425051f909848a8f2e81e34c0c68ad36354a) · [이전 홈페이지 백업 / Previous design backup](https://github.com/MayDayCom/mayday-obi/tree/backup/before-workbench-design-20261112)

## 펌웨어 상태

**펌웨어 배포 중**

ESP32-S3용 펌웨어가 GitHub에 등록되어 있습니다. **현재 버전은 [홈페이지의 USB 펌웨어 설치 영역](https://maydaycom.github.io/mayday-obi/#firmware)에서 자동으로 확인**할 수 있습니다.

[펌웨어 파일과 설치 안내](firmware/)

## USB 설치 집계 / USB install count

- 홈페이지에서 USB 최초 설치·복구 또는 업데이트가 완료될 때 Cloudflare Workers와 D1으로 집계합니다. 같은 기기에 다시 설치하면 별도 건으로 집계합니다.
- The website records completed USB installs, recoveries, and updates in Cloudflare D1 through a Worker. Repeat installs count separately.
- [설치 건수 갱신 안내 / Install count refresh](docs/usb-install-count.md)

## v1.11a 변경 사항 · What's new — 2026-12-03

- **화면 밝기 조절** — 밝기 탭에서 10~100%를 5% 단위로 조절하고 즉시 확인할 수 있습니다. 저장한 밝기는 재부팅과 화면 꺼짐·슬립 복귀 후에도 유지됩니다.
- **화면 설정 개선** — Wi-Fi 설정과 같은 제목·탭 디자인을 적용하고 터치하기 쉽게 탭 높이를 늘렸습니다. 화면 보호의 세 슬라이더를 유지하면서 ON/OFF·시간 표시를 고정 열로 정렬하고 슬라이더를 넓혔습니다.
- **Brightness control** — Adjust brightness from 10–100% in 5% steps with immediate preview. Saved brightness is restored after reboot and wake.
- **Display settings** — Wi-Fi-style tabs with taller touch targets, aligned protection switches and time values, and wider sliders.
- 펌웨어 표시 버전 / Device version `v.1.11a`, 빌드 / Build `2026.12.03-1707`.

[v1.11a 릴리즈 / Release](https://github.com/MayDayCom/mayday-obi/releases/tag/v1.11a)

## v1.10w 변경 사항 · What's new

- **Wi-Fi 업데이트 보안** — Wi-Fi 업데이트 웹서버에 8자리 PIN 로그인을 추가했습니다.
- **펌웨어 정보** — 기기 화면에 OBI 이름, 펌웨어 버전, 빌드 날짜와 시각을 표시합니다.
- **Wi-Fi update security** — Added 8-digit PIN login to the Wi-Fi update web server.
- **Firmware information** — The device screen now shows the OBI name, firmware version, and build date/time.

## v1.10v · 모바일 배터리 상태 화면 / Mobile battery dashboard

**빌드 / Build `2026.11.11-1804`**

- 스마트폰에서 팩 전압, 잠금 상태, 셀 전압 5개와 조작 버튼을 화면 상단에서 바로 확인할 수 있습니다. 상세 수치는 한 줄씩 정리했습니다.
- On phones, pack voltage, lock status, all five cell voltages, and battery controls appear near the top. Other readings use compact rows.


## v1.10v · 영문 표시 보완 / English display fixes

**빌드 / Build `2026.11.10-1546` · 버전은 v1.10v로 유지합니다. / Version remains v1.10v.**

- ENG 제조일을 `10 Nov 2026` 형식으로 표시합니다. 배터리를 다시 읽지 않아도 언어 전환 즉시 날짜 표시가 바뀝니다.
- Wi-Fi 검색 결과와 웹 페이지 제목의 누락 번역을 추가하고, 긴 상태 문구가 잘려 번역되지 않던 문제를 수정했습니다. F0513의 영문 안내를 읽기 전용으로 바로잡았습니다.
- 최대 4KB USB 전송 및 소수점 한 자리 진행률 처리는 유지합니다.

- ENG manufacture dates use `10 Nov 2026`. Switching languages updates the date immediately without another battery read.
- Added missing Wi-Fi search and web-page title translations, prevented truncated status messages from bypassing translation, and corrected the F0513 read-only description.
- USB transfers still support up to 4KB per block and progress retains one decimal place.

## v1.10v · USB 업데이트 속도 개선

**빌드 `2026.11.10-1502`**

- 기기의 수신 버퍼에 맞춰 최대 4KB씩 전송해 응답을 기다리는 횟수를 줄였습니다.
- USB 수신 중 화면 갱신과 주변 작업의 대기를 줄이고, 웹 진행률은 최대 초당 10회 갱신합니다. 퍼센트는 소수점 한 자리로 표시합니다.
- 기존 기기가 알리는 1KB·128바이트 전송도 지원합니다. v1.10v를 설치한 기기는 다음 업데이트부터 개선된 4KB 전송을 사용할 수 있습니다.
- 최초 설치는 `firmware.factory.bin`, 기존 기기의 업데이트는 `firmware.bin`을 사용합니다.

**Build `2026.11.10-1502`**

- Transfers negotiate up to 4KB per block according to the device's receive buffer, reducing acknowledgement waits.
- The device prioritizes USB reception while periodically refreshing its display. Web progress refreshes up to 10 times per second and retains one decimal place.
- Existing 1KB and 128-byte receivers remain supported. Devices running v1.10v can use the improved 4KB transfer mode for subsequent updates.
- Use `firmware.factory.bin` for first installation and `firmware.bin` for updates.

## v1.10u 변경 사항 · What's new

**빌드 `2026.11.07-0945`**

- **본체 전압 표시** — OBI 전원용 배터리 전압을 읽을 수 없으면 상단에 `-- V`로 표시합니다. 전압이 읽히면 기존처럼 숫자로 표시합니다.
- **잠금 이력** — 기기에서 **데이터읽기**를 하면 잠금 원인이 확인된 팩만 ROM ID별로 저장합니다. **락 해제** 결과는 전후 상태 코드와 잠금 원인을 같은 기록에 남깁니다. 최근 32건은 기기에 저장되어 재부팅 후에도 남습니다.
- **CSV 현지 시각** — 기기에서 **펌웨어 업데이트 & 배터리 상태 확인**을 시작한 뒤 같은 Wi-Fi에서 기기 주소를 열고 **잠금 및 해제 기록**에서 팩을 선택합니다. **CSV 다운로드**를 누르면 브라우저의 시간대 기준으로 `YYYY-MM-DD HH:mm:ss` 형식의 시각이 저장됩니다. 기기 시각을 확인할 수 없었던 기록은 시각을 빈칸으로 표시합니다.
- **화면보호기** — 기기 시각이 유효해지기 전에는 **MAYDAY OBI** 로고가 천천히 움직입니다. 유효한 시각이 있으면 시계를 표시하며, Wi-Fi가 끊겨도 기기 시계가 유효한 동안 계속 표시합니다. **화면 보호 설정 → 미리보기**에서 확인할 수 있습니다.
- **진단 표시** — 상태 배지와 Wi-Fi 배터리 화면에서 잠금 원인을 볼 수 있습니다. 오류 초기화는 전후 상태를 화면에 표시하며, Wi-Fi 페이지 하단에서 최근 디버그 로그를 볼 수 있습니다.

**Build `2026.11.07-0945`**

- **Board battery voltage** — The top bar shows `-- V` when the OBI's own battery voltage is unavailable. A valid reading still appears as a voltage.
- **Lock history** — OBI records the last 32 abnormal reads by battery ROM ID. An unlock attempt adds the before-and-after status codes, lock causes, and outcome to the same record. History survives a reboot.
- **Local CSV timestamps** — Start **Firmware Update & Battery Status** on the device and open its address on the same Wi-Fi network. Select a pack under **Lock and unlock history**, then choose **Download CSV**. Times use the browser's time zone in `YYYY-MM-DD HH:mm:ss` format. Entries without a valid device time have blank timestamps.
- **Screensaver** — The **MAYDAY OBI** logo moves across the screen until the device has a valid time. The clock then appears and keeps running if Wi-Fi disconnects. Check it under **Display → Preview**.
- **Diagnostics** — View lock causes and before-and-after error-reset results on the device or the Wi-Fi dashboard. Recent device events appear in the web debug log.

## 사용 보드와 연결

- ESP32-S3 3.5인치 터치스크린 보드
- **P2:** IO5 → DATA, IO6 → ENABLE
- **P3:** GND → 배터리 B−, 3.3V → 4.7kΩ 저항 → DATA
- **18V B+를 ESP32에 직접 연결하지 마세요.**

[실제 보드 후면 사진](assets/esp32-s3-3.5-back.jpg) · [마끼다 LXT 배선도](https://maydaycom.github.io/mayday-obi/#wiring) · [사용 보드 구매처](https://s.click.aliexpress.com/e/_c4VYI0z1)

연결 전에 사용 중인 보드의 핀 방향과 펌웨어 설정을 확인하세요.

## 보드 전원: USB-C 또는 리튬이온 배터리

- **USB-C:** 5V 전원 공급 및 보드 충전회로를 통한 1셀 배터리 충전
- **P5 (JST 1.25mm 2핀):** 보호회로가 있는 1셀(1S) 3.7V 리튬이온/리튬폴리머 배터리
- **전원 2가닥:** 배터리 `+` → **P5 +**, 배터리 `−` → **P5 −**.
- **전압 측정 2가닥:** 배터리 `+` → **R1 100kΩ** → 공통 분압점, 배터리 `−` → **R2 100kΩ** → **같은 공통 분압점**.
- **ADC 연결:** 두 저항이 만나는 분압점에서 **IO9 한 곳에만 연결**합니다. **IO14는 연결하지 않습니다.**
- 현재 `main.cpp`의 `PIN_BAT_ADC = 9`, `BAT_DIV = 2.0` 설정에 맞춘 회로입니다.
- **P5 극성:** USB-C 쪽이 `+`, 반대쪽이 `−`입니다. 실제 기판 극성을 먼저 확인하세요.
- 배터리만 연결했을 때 필요하면 보드의 **Battery switch** 버튼을 누릅니다.
- 2셀 이상 직렬 연결이나 마끼다 LXT 18V를 P5에 직접 연결하지 마세요.

[배터리 전원 및 IO9 전압 측정 연결도](https://maydaycom.github.io/mayday-obi/#battery-power)

## BMS 지원 참고

마끼다 **LXT 전용**입니다. 지원 기판 목록은 [원본 OBI의 Makita Wiki](https://github.com/mnh-jansson/open-battery-information/wiki/Makita)를 참고하세요. 해당 목록은 **MAYDAY OBI 펌웨어 자체의 호환성 검증 결과가 아닙니다.**

## 자료 출처

MAYDAY OBI는 **Martin Jansson**의 [Open Battery Information](https://github.com/mnh-jansson/open-battery-information)을 바탕으로 제작한 비공식 프로젝트입니다.

원본 OBI: [MIT License](https://github.com/mnh-jansson/open-battery-information/blob/main/LICENSE.md) · Copyright (c) 2024 Martin Jansson.

참고: [KST Makita 프로젝트](https://ai.kenhsangtao.com/makita/). 본 프로젝트는 Makita의 공식 제품이나 후원 프로젝트가 아닙니다.


## 홈페이지 디자인 / Website design

Raycast 방향의 진단·USB 우선 화면으로 한글/영문 홈페이지를 새롭게 정리했습니다. / Refreshed the Korean and English site with a Raycast-inspired diagnostic and USB-first layout.

설치 기능·펌웨어·카운터·기존 안내 자료는 유지합니다. 백업 기준과 롤백 방법: [웹 변경 로그](docs/web-redesign.md). / Installation, firmware, counters and reference content are preserved. See the [website change and rollback log](docs/web-redesign.md).
