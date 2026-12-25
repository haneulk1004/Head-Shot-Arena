# 아레나 생존 모드 v9.24.0 · 머리가 무기로 변하는 보스

[게임 파일 내려받기](https://github.com/haneulk1004/Head-Shot-Arena/raw/arena-v9-dev/versions/v9.24.0/dist/index.html) · [버전 설명](V9.24.0.md) · [이전 보관판](../v9.22.0/)

![보스 네 종과 스테이지](images/stages.jpg)

보스 네 종의 머리가 접혀 들어가고 그 자리에서 무기가 펼쳐집니다. v9.22.0에서는 머리가 그대로 남고 무기가 머리 위에 얹혀 있었습니다.

네메시스를 쓰러뜨린 뒤 나오는 코어 재충전 장면도 새로 만들었습니다. 코어가 가슴으로 들어가면 빛이 발끝에서 머리까지 차오르고 체력이 함께 회복됩니다.

![코어 재충전](images/recharge.jpg)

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

보스 처치 뒤의 진화 장면은 `#evo1`~`#evo3`, 코어 재충전 장면은 `#evo4`로 바로 볼 수 있습니다.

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
