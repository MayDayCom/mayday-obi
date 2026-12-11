# MAYDAY OBI 첫 화면 디자인 비교

임시 브랜치 `preview/web-redesign` 전용. 운영 배포용이 아닙니다.

## PC에서 보기

이 브랜치를 별도 폴더로 받은 다음 저장소 루트에서 실행하세요.

```powershell
py -m http.server 8787 --bind 0.0.0.0
```

브라우저에서 http://127.0.0.1:8787/preview/redesign/ 를 여세요.
위쪽 **현재 / 새 디자인**, **PC / Galaxy**를 누르면 비교할 수 있습니다.
Galaxy는 폭 412 CSS px 비교 모드이며 실제 휴대폰에서도 반응형으로 표시됩니다.

## 갤럭시에서 보기

PC와 같은 Wi-Fi에서 `http://PC의IPv4주소:8787/preview/redesign/`에 접속하세요.
Windows 방화벽이 Python 접근을 차단하면 휴대폰에서 연결되지 않을 수 있습니다.
인터넷 외부 공개, 터널, 방화벽 설정 변경은 하지 않았습니다.

## 구현 범위

- `index.html`: 비교 도구. 새 디자인이 기본이며 실제 폰에서는 화면 폭에 맞게 표시됩니다.
- `current.html`: 기준 main(eb5f207)의 헤더/첫 섹션과 CSS를 복사한 정적 사본. 설치·분석·외부 스크립트는 제외했습니다. 외부 웹 폰트는 시스템 글꼴로 대체했습니다.
- `new.html`: 새 첫 화면. 진단 화면과 모의 USB 설치.
- 설치 동작은 미리보기 안내창만 엽니다. Web Serial/WebUSB/블루투스, 펌웨어 다운로드, 분석 이벤트, 네트워크 API 호출 없음.
- `connect-src 'none'` CSP 및 iframe 권한 제한 적용. 이미지 원본은 폴더에 보관하며, 외부 미리보기의 이미지 표시를 위해 GitHub Raw 주소로 로드합니다. 스타일과 스크립트는 폴더 안에 있습니다.
- GitHub 파일/폴더 링크는 소스 열람 주소입니다. GitHub Pages나 공개 미리보기 주소가 아닙니다.

디자인 기준은 DESIGN-NOTES.md, 배포 차단 점검은 DEPLOYMENT-CHECK.md를 참고하세요.

## 외부 스마트폰에서 바로 보기

[현재 / 새 디자인 비교](https://raw.githack.com/MayDayCom/mayday-obi/refs/heads/preview/web-redesign/preview/redesign/index.html)

GitHub 임시 브랜치를 raw.githack.com에서 읽어 표시합니다. Pages 배포가 아닙니다. 처음에는 External Content Notice에서 **Open the page**를 누르세요. PC 서버나 같은 Wi-Fi가 필요하지 않습니다. 이미지에 한해 공개 GitHub Raw를 허용하며 USB/설치 API 호출 차단은 유지합니다.
