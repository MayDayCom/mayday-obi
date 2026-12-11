# Website redesign and rollback

## Scope / 변경 범위

- OBI: Raycast-inspired dark diagnostic/USB-first design.
- Full Korean and English pages; responsive header, installation, downloads, gallery and reference sections.
- Existing firmware, USB installer/transfer/version logic and counters remain byte-for-byte unchanged.
- 한글·영문 전체 페이지에 승인한 디자인 적용. 배선도·BMS/설정 이미지·업데이트 기록·카운터·연결 링크 보존.
- Hardware connection or firmware writes are not part of website validation.

## Before / 복구 기준

- Previous main: `eb5f207d9b4bfe2ad04ae729745f43e970f40d1a`
- Backup tag: `backup/web-before-redesign-20261211-233526`
- Local full ZIP and Git bundle are recorded in the task backup manifest.
- After publication, revert the website redesign commit on main and push to trigger the normal Pages workflow. Do not force-push or reset main.
- 원복은 이 웹 디자인 커밋을 `git revert`한 뒤 main에 푸시합니다. 이후 변경 이력을 삭제하지 않습니다.

## Verification / 검증

- Both language pages retain original section IDs, installer IDs, confirmation checkboxes, firmware links, reference text and scripts.
- Responsive browser review covers desktop and Galaxy-sized viewports, theme selection, anchor navigation and language switch.
- Build/package and original automated tests are run before publication. No firmware rebuild or device installation.

### Completed checks

- Desktop review and 412×915 Galaxy-sized review: no horizontal overflow; images, theme buttons, anchors and language navigation checked.
- OBI cross-install tests passed, 9 serial timeout/cleanup scenarios passed, 9 target identity scenarios passed.
- Deskgear cross-install tests passed, 8 serial cleanup scenarios passed, 9 target identity scenarios passed.
- Deskgear production packaging passed as v1.00p; no firmware rebuild.
- Backup ZIP integrity and Git bundle verification passed for both repositories; backup tags pushed before deployment.
- Firmware SHA-256 and original installer source integrity are recorded in web-integrity.json.
- No USB port opened and no actual device firmware installation performed during this website change.

### Visitor copy cleanup / 방문자 문구 정리

- Removed the developer-facing website redesign and preservation notice from both Korean and English pages. / 한글·영문 페이지에서 방문자에게 불필요한 홈페이지 작업 설명 문구를 삭제했습니다.
- Installation instructions, safety checks, firmware history and functionality remain unchanged. / 설치 안내·확인 항목·펌웨어 업데이트 기록과 기능은 유지합니다.
