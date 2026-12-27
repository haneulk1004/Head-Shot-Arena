# HEAD-SHOT ARENA v9.38.0 · 얼어붙은 연구소와 글라시어 (PC)

**[PC로 플레이](https://haneulk1004.github.io/Head-Shot-Arena/pc/)** · [파일 내려받기](https://github.com/haneulk1004/Head-Shot-Arena/raw/arena-v9-dev/versions/v9.38.0/pc/index.html) · [버전 설명](V9.38.0.md) · [이전 보관판](../v9.29.0/)

![글라시어의 얼음 드릴, 냉기포, 얼음벽](images/glacier.jpg)

네메시스를 쓰러뜨리면 눈 내리는 다섯 번째 스테이지로 이동합니다. 보스 글라시어는 땅속으로 들어가 표시된 네 곳 중 한 곳에서 솟아오릅니다.

![스테이지 5와 화면 위 목표](images/stage5_goals.jpg)

이 버전은 PC 전용입니다. 모바일 버전은 [v9.29.0](../v9.29.0/)이며 [웹에서 플레이](https://haneulk1004.github.io/Head-Shot-Arena/mobile/)할 수 있습니다.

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
| 글라시어 | `#glacier` |

`#winter`를 붙이면 스테이지 5의 첫 목표부터 시작합니다.

## 조작 방법

| 동작 | 키 |
| --- | --- |
| 이동 | WASD 또는 방향키 |
| 대시 | Space 또는 Shift |
| 세이버, 권총, 라이플, 스컬 | 1, 2, 3, 4 |
| 머리 던지기 | 스컬 상태에서 4 |
| 멈춤 | P 또는 Esc |

공격은 가까운 적에게 자동으로 나갑니다. 대시하는 동안에는 피해를 받지 않고, 다시 쓰기까지 2.5초가 걸립니다.

## 테스트

Node.js로 이 폴더에서 실행합니다.

```sh
export EDITION=pc
for t in tests/*.cjs; do case "$t" in tests/evolution990.cjs|tests/view922.cjs) ;; *) node "$t" || exit 1;; esac; done
for i in 1 2 3 4; do node tests/evolution990.cjs "#evo$i" || exit 1; done
for b in boss titan volt nemesis; do node tests/view922.cjs "#$b" || exit 1; done
```

[오디오 출처](AUDIO-CREDITS.md)
