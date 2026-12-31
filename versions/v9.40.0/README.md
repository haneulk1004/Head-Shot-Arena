# HEAD-SHOT ARENA v9.40.0 · 새 캐릭터 3명과 새 로봇 (PC)

**[PC로 플레이](https://haneulk1004.github.io/Head-Shot-Arena/pc/)** · [파일 내려받기](https://github.com/haneulk1004/Head-Shot-Arena/raw/arena-v9-dev/versions/v9.40.0/pc/index.html) · [버전 설명](V9.40.0.md) · [이전 보관판](../v9.38.0/)

![미니봇, 제피르, 볼더 중 한 명을 고르는 화면](images/select.jpg)

시작할 때 미니봇, 제피르, 볼더 중 한 명을 고릅니다. 체력, 속도, 무기 성능이 서로 다릅니다.

![볼더와 네메시스의 전투](images/battle.jpg)

플레이어, 적, 보스, 동료 로봇의 모습을 모두 새로 만들었습니다.

이 버전은 PC 전용입니다.

## 실행

웹 주소를 열거나, 파일 하나(29MB)를 내려받아 브라우저로 여세요. 설치는 필요 없습니다. 크롬이나 엣지 최신 버전을 권합니다.

스테이지 배경음악은 들어 있지 않아 효과음만 나옵니다.

주소 끝에 다음을 붙이면 보스전부터 시작합니다. 연습 점수는 최고 기록에 들어가지 않습니다.

| 보스 | 보스전 |
| --- | --- |
| 인페르노 | `#boss` |
| 몰튼 타이탄 | `#titan` |
| 볼트 레비아탄 | `#volt` |
| 네메시스 | `#nemesis` |
| 글라시어 | `#glacier` |

`#winter`를 붙이면 스테이지 5의 첫 목표부터 시작합니다.

이 버전만 받으려면 전체 복제 대신 다음을 씁니다.

```sh
git clone --filter=blob:none --no-checkout --single-branch -b arena-v9-dev https://github.com/haneulk1004/Head-Shot-Arena.git
cd Head-Shot-Arena
git sparse-checkout set --no-cone /versions/v9.40.0/ /AGENTS.md /README.md
git checkout arena-v9-dev
```

Windows의 Git Bash에서는 먼저 `export MSYS_NO_PATHCONV=1`을 실행합니다.

## 조작 방법

| 동작 | 키 |
| --- | --- |
| 캐릭터 고르기 | 1, 2, 3 또는 화살표, 시작은 Enter |
| 이동 | WASD 또는 방향키 |
| 대시 | Space 또는 Shift |
| 세이버, 권총, 라이플, 스컬 | 1, 2, 3, 4 |
| 머리 던지기 | 스컬 상태에서 4 |
| 멈춤 | P 또는 Esc |

공격은 가까운 적에게 자동으로 나갑니다. 대시하는 동안에는 피해를 받지 않고, 다시 쓰기까지 2.5초가 걸립니다.

## 테스트

Node.js로 이 폴더에서 실행합니다.

모든 검사를 동시에 실행합니다. 하나라도 실패하면 실패로 끝납니다.

```sh
node run-tests.cjs
```

하나씩 실행하려면 다음을 씁니다.

```sh
export EDITION=pc
for t in tests/*.cjs; do case "$t" in tests/evolution990.cjs|tests/view922.cjs) ;; *) node "$t" || exit 1;; esac; done
for i in 1 2 3 4; do node tests/evolution990.cjs "#evo$i" || exit 1; done
for b in boss titan volt nemesis; do node tests/view922.cjs "#$b" || exit 1; done
```

[오디오 출처](AUDIO-CREDITS.md)
