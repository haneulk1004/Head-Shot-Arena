# HEAD-SHOT ARENA v9.29.0 · PC와 모바일

| | HEAD-SHOT ARENA PC | HEAD-SHOT ARENA Mobile |
| --- | --- | --- |
| 웹에서 플레이 | **[PC로 플레이](https://haneulk1004.github.io/Head-Shot-Arena/pc/)** | **[모바일로 플레이](https://haneulk1004.github.io/Head-Shot-Arena/mobile/)** |
| 파일 내려받기 | [pc/index.html](https://github.com/haneulk1004/Head-Shot-Arena/raw/arena-v9-dev/versions/v9.29.0/pc/index.html) | [mobile/index.html](https://github.com/haneulk1004/Head-Shot-Arena/raw/arena-v9-dev/versions/v9.29.0/mobile/index.html) |
| 조작 | 키보드 | 화면 터치 |
| 화질 | 그림자 켜짐 | 그림자 꺼짐, 속도에 맞춰 화질 자동 조절 |

[버전 설명](V9.29.0.md) · [이전 보관판](../v9.28.0/)

![PC와 모바일 화면](images/editions.jpg)

캐릭터, 보스, 스테이지, 공격 수치는 두 버전이 똑같습니다. 원본 하나에서 함께 만들어지고 버전 번호도 같습니다.

## 실행

웹 주소를 열거나, 파일 하나를 내려받아 브라우저로 여세요. 설치는 필요 없습니다.

스테이지 배경음악은 들어 있지 않아 효과음만 나옵니다.

주소 끝에 다음을 붙이면 보스전부터 시작합니다.

| 보스 | 보스전 |
| --- | --- |
| 인페르노 | `#boss` |
| 몰튼 타이탄 | `#titan` |
| 볼트 레비아탄 | `#volt` |
| 네메시스 | `#nemesis` |

주소 끝에 `?check`를 붙이면 화면 아래에 초당 화면 수와 화질이 표시됩니다.

## 조작 방법

- PC: WASD 또는 방향키로 이동하고 1~4로 세이버, 권총, 라이플, 스컬을 선택합니다. P 또는 Esc로 멈춥니다.
- 모바일: 왼쪽을 드래그해 이동하고 하단 무기 버튼을 누릅니다. 스컬은 한 번 더 누르면 머리를 던집니다. 우측 상단 버튼으로 멈춥니다.

## 테스트

Node.js로 이 폴더에서 실행합니다. `EDITION`에 `pc` 또는 `mobile`을 넣습니다. `mobile941`은 모바일 전용입니다.

```sh
export EDITION=mobile
for t in tests/*.cjs; do [ "$t" = tests/evolution990.cjs ] || node "$t" || exit 1; done
for i in 1 2 3 4; do node tests/evolution990.cjs "#evo$i" || exit 1; done
for b in boss titan volt nemesis; do node tests/view922.cjs "#$b" || exit 1; done
```

[오디오 출처](AUDIO-CREDITS.md)
