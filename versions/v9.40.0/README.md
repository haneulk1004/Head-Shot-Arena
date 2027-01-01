# HEAD-SHOT ARENA v9.40.0 · PC 실행 및 플레이 안내

**[PC로 플레이](https://haneulk1004.github.io/Head-Shot-Arena/pc/)** · [파일 내려받기](https://github.com/haneulk1004/Head-Shot-Arena/raw/arena-v9-dev/versions/v9.40.0/pc/index.html) · [버전 설명](V9.40.0.md) · [이전 보관판](../v9.38.0/)

![미니봇, 제피르, 볼더 중 한 명을 고르는 화면](images/select.jpg)

시작할 때 미니봇, 제피르, 볼더 중 한 명을 고릅니다. 체력, 속도, 무기 성능이 서로 다릅니다.

![볼더와 네메시스의 전투](images/battle.jpg)

플레이어, 적, 보스, 동료 로봇의 모습을 모두 새로 만들었습니다.

이 버전은 PC 전용입니다.

## V9.40.0에서 달라진 점

- **다운로드 용량 25% 감소** — PC판 HTML 파일을 44.76MB에서 33.59MB로 줄였습니다. 시작 그림은 2048×1152 해상도를 유지하고 캐릭터 색상 이미지 38개와 음원 10개를 압축했습니다.

- **캐릭터와 드론** — 선택 화면에서 미니봇, 제피르, 볼더의 정지 그림을 비교하세요. 제피르와 볼더는 진화 단계에 따라 전용 드론의 모습도 4단계로 바뀝니다.
- **보급품 찾기** — 청록 십자가는 체력, 주황 총알은 탄약, 보라 다이아몬드는 보스 코어입니다. 대형 보급품에는 빛기둥과 ‘보급품’ 표시가 뜹니다. 화면 밖으로 벗어나면 가장자리 화살표를 따라가세요.
- **스테이지 1 전력 장치** — 장치마다 원 안에서 5초를 채우면 체력 5와 권총 5발, 라이플 10발을 회복합니다. 두 곳을 모두 켜면 인페르노 등장 연출이 끝난 뒤 15초 동안 공격력이 10% 오릅니다.
- **스테이지 사운드** — 스테이지 1~5에 배경음악 5곡과 환경음 5개를 넣었습니다. 다음 스테이지로 이동할 때 두 곡이 자연스럽게 이어집니다.

제한 시간 안에 두 장치를 켜면 대형 보급품도 받습니다. 두 번째 장치의 회복이 적용되기 직전 체력이 70% 미만이면 체력, 70% 이상이면 탄약이 지급됩니다.

## 실행

웹 주소를 열거나, HTML 파일 하나(약 33.6MB)를 내려받아 브라우저로 여세요. 설치는 필요 없습니다. 크롬이나 엣지 최신 버전을 권합니다.

다운로드판에는 배경음악과 환경음이 포함되어 있습니다. [음원 정보](AUDIO-CREDITS.md)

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
