# 아레나 생존 모드 v9.22.0 · 새 캐릭터와 스테이지 배경

[게임 파일 내려받기](https://github.com/haneulk1004/Head-Shot-Arena/raw/arena-v9-dev/versions/v9.22.0/dist/index.html) · [버전 설명](V9.22.0.md) · [이전 보관판](../v9.10.0/)

![보스 네 종과 스테이지](images/stages.jpg)

플레이어, 적, 보스를 2.5등신 로봇으로 새로 만들었습니다. 스테이지 1~3에는 펌프 시설, 용암 제련소, 수정 구역 배경이 들어갔습니다. 보스가 화면 위쪽에 있으면 화면이 함께 올라가 얼굴과 무기가 체력바에 가리지 않습니다.

## 실행

`dist/index.html`을 내려받아 브라우저로 여세요. 설치는 필요 없습니다. 웹 플레이 링크는 별도 서비스이며 이 버전이 아닙니다.

스테이지 배경음악은 파일에 들어 있지 않습니다. `index.html` 옆에 `audio913` 폴더가 있으면 재생되고, 없으면 효과음만 나옵니다.

주소 끝에 다음을 붙이면 보스전부터 시작합니다.

| 보스 | 보스전 |
| --- | --- |
| 인페르노 | `#boss` |
| 몰튼 타이탄 | `#titan` |
| 볼트 레비아탄 | `#volt` |
| 네메시스 | `#nemesis` |

## 조작 방법

- PC: WASD 또는 방향키로 이동하고 1~4로 세이버, 권총, 라이플, 스컬을 선택합니다.
- 모바일: 왼쪽을 드래그해 이동하고 하단 무기 버튼을 누릅니다. 스컬은 한 번 더 누르면 머리를 던집니다.
- P, Esc 또는 화면 우측 상단 버튼으로 멈춥니다.

## 테스트

Node.js로 이 폴더에서 실행합니다.

```sh
for t in tests/*.cjs; do [ "$t" = tests/evolution990.cjs ] || node "$t" || exit 1; done
for i in 1 2 3 4; do node tests/evolution990.cjs "#evo$i" || exit 1; done
for b in boss titan volt nemesis; do node tests/view922.cjs "#$b" || exit 1; done
```

[오디오 출처](AUDIO-CREDITS.md)
