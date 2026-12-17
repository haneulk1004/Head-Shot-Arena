# Head-Shot Arena · 아레나 생존 (뱀서류)

[두 게임 비교](https://github.com/haneulk1004/Head-Shot-Arena/tree/main#readme) · [2.5D 횡스크롤로 이동](https://github.com/haneulk1004/Head-Shot-Arena/tree/side-scroller-2.5d#readme)

몰려오는 적을 피해 사방으로 이동하고, 자동 공격으로 적을 처치해 레벨을 올리세요. 강화 능력을 선택하고 보스 코어를 모으면 미니봇이 하이브리드와 타이탄으로 진화합니다.

**[최신 V7.4 · Muse 버전 게임 파일](index.html)** · [V7.4 오프라인판](Arena-V7.4.html) · [조작 방법](#조작-방법) · [V7.2 오프라인판](https://github.com/haneulk1004/Head-Shot-Arena/tree/v7.2) · [V6](https://github.com/haneulk1004/Head-Shot-Arena/tree/v6) · [V5](https://github.com/haneulk1004/Head-Shot-Arena/tree/v5)

<a id="v74"></a>

## V7.4 · Muse 버전

Muse와 함께 다듬은 버전입니다. 캐릭터는 그대로 두고, 플레이 중 툭툭 끊기던 문제와 배경, 카메라를 손봤습니다. 현재 버전 파일은 [index.html](index.html)이고, 인터넷 없이 실행되는 오프라인판은 [Arena-V7.4.html](Arena-V7.4.html)입니다.

## V7.4에서 달라진 점

- **끊김 수정**　드롭 아이템과 보스의 조명 때문에 그래픽 프로그램이 플레이 중에 반복해서 다시 만들어지던 문제를 고쳤습니다. 조명 개수를 고정하고, 적 형상은 시작 전에 미리 만들어 두며, 그림자 범위와 화면 해상도 배율을 줄였습니다.
- **원자로 아레나 배경**　질감 있는 금속 패널 바닥, 전투 구역 둘레의 소품, 먼 냉각탑과 원자로 돔, 하늘과 안개로 층을 나눈 배경으로 바꿨습니다. 보스가 등장하면 배경 발광과 안개가 붉게 바뀌고, 보스를 잡으면 청록으로 돌아옵니다.
- **카메라 각도**　위에서 내려다보던 각도를 중간 각도(플레이어 위 14 · 뒤 18)로 낮춰 앞쪽 시야와 깊이감을 확보했습니다. 모바일에서는 같은 각도로 조금 멀리서 잡아 시야를 넓힙니다.

## V7.4 시작하기

1. 오프라인판 [Arena-V7.4.html](Arena-V7.4.html)을 열고 오른쪽 위의 **Download raw file** 버튼으로 저장하세요. 인터넷 없이 바로 실행됩니다.
2. 저장한 HTML 파일을 WebGL이 지원되는 Chrome이나 Edge에서 여세요.
3. **GAME START**로 게임을 시작하세요. 조작 방법은 아래 안내와 같습니다.

<a id="v73"></a>

## V7.3

V7.2를 이어서 개선한 버전입니다. 현재 버전 파일은 [index.html](index.html)입니다.

## V7.3에서 달라진 점

- **최고 기록 저장**　최고 점수·최장 생존 시간·최다 처치 수가 브라우저에 저장되고, 시작 화면과 게임오버 결과 화면에 표시됩니다. 기록을 경신하면 결과 화면에 배지가 뜹니다.
- **빠른 첫 접촉**　적이 더 가까운 거리에서 나타나 시작 직후부터 전투가 이어지고, 화면 밖에 있는 가장 가까운 적의 방향을 화살표로 알려줍니다.
- **보스 레이저**　발사 전에 예고선이 먼저 표시됩니다. 예고선을 보고 피하세요. 맞으면 20의 피해를 받습니다.
- **모바일 레벨업 카드**　좁은 화면에서도 카드 3장이 한눈에 들어오도록 다듬었습니다.
- 시작 화면에 목표와 조작 안내를 추가했습니다.

## V7.3 시작하기

1. [index.html](index.html)을 열고 오른쪽 위의 **Download raw file** 버튼으로 저장하세요.
2. 저장한 HTML 파일을 WebGL이 지원되는 Chrome이나 Edge에서 여세요. Three.js를 CDN에서 불러오므로 인터넷 연결이 필요합니다.
3. **GAME START**로 게임을 시작하세요.

조작 방법은 아래 V7.2 안내와 같습니다. 오프라인 실행이 필요하면 V7.2 파일([Arena-V7.2.html](Arena-V7.2.html))을 사용하세요.


<a id="v72"></a>

## V7.2 보관판

**무기를 바꾸면 머리가 변신하고, 보스 코어를 모으면 몸체가 진화합니다.**  
몰려오는 적을 피해 성장하고 보스 INFERNO REACTOR에 도전하는 3D 웹 서바이벌 게임입니다.

[**V7.2 게임 다운로드**](https://github.com/haneulk1004/Head-Shot-Arena/raw/refs/heads/v7.2/Arena-V7.2.html) · [ZIP 다운로드](https://github.com/haneulk1004/Head-Shot-Arena/raw/refs/heads/v7.2/Arena-V7.2.zip) · [모션 영상](Motion-v6.mp4) · [12가지 외형](Lineup-v6.jpg) · [사용 안내](Guide-v6.md)

## V7.2 생존 모드

추격형, 중장갑형, 고속형, 치유형, 보스 모두 붉은 기계 장갑과 상아색 변이 장갑을 조합한 모델을 사용합니다. 시작 메뉴의 **V7 적 5종 보기**에서 확대 버튼을 눌러 각 모델을 비교하고 드래그로 회전해 보세요.

![고속형, 치유형, 보스의 게임 내 모델](Enemies-v7.2.png)

## 플레이어 모션 체험

![미니봇, 하이브리드, 타이탄의 동작을 비교하는 V6 모션 체험 화면](Motion-Lab.png)

## V7.2 시작하기

1. [Arena-V7.2.html](Arena-V7.2.html)을 열고 오른쪽 위의 **Download raw file** 버튼으로 저장하세요.
2. 저장한 HTML 파일을 WebGL이 지원되는 Chrome이나 Edge에서 여세요. 설치 없이 오프라인에서도 실행됩니다.
3. **GAME START**로 게임을 시작하거나 **모션 체험**에서 세 단계의 이동과 변신을 비교하세요.

## 조작 방법

| 동작 | PC | 모바일 |
| --- | --- | --- |
| 이동 | WASD 또는 방향키 | 화면 왼쪽 드래그 |
| 머리 교체 | 숫자 1~4 | 화면 상단 아이콘 |
| 공격 | 범위 안의 적에게 자동 공격 | 자동 공격 또는 화면 오른쪽 터치 |

한글 입력 상태에서도 WASD 키 위치를 인식합니다. 모션 체험에서는 발판 위에서 동작을 확인하고, 일반 게임에서는 맵을 자유롭게 이동할 수 있습니다.

## 변신과 진화

![미니봇에서 하이브리드를 거쳐 타이탄으로 진화하는 모습](Evolution-v6.jpg)

- **머리 4종**　1 SABER · 2 PISTOL · 3 RIFLE · 4 MECHA SKULL
- **몸체 3종**　MINI BOT으로 시작해 첫 번째 보스 코어를 획득하면 HYBRID, 두 번째에는 TITAN으로 진화합니다. 코어는 떨어진 뒤 5초 안에 획득하세요.
- **레벨업**　일반 적과 빠른 적, 근접 탱커, 치유 드론을 상대하며 경험치를 모으세요. 레벨을 올리면 능력 강화와 스킨 등 무작위로 제시된 항목에서 하나를 선택할 수 있습니다.

## 개발 및 테스트

HTML5, CSS, JavaScript, Three.js r128을 사용합니다. [index.html](index.html)은 외부 CDN을 사용하는 개발용 파일입니다. [쇼룸](Showroom-v6.html)에서는 캐릭터를 회전하고 확대할 수 있습니다.

```bash
git clone --branch arena-survival https://github.com/haneulk1004/Head-Shot-Arena.git
cd Head-Shot-Arena
npm ci
npx playwright install chromium
npm test
```

[V7.2 생존 모드 보관본](https://github.com/haneulk1004/Head-Shot-Arena/tree/v7.2) · [버전 6](https://github.com/haneulk1004/Head-Shot-Arena/tree/v6) · [버전 5](https://github.com/haneulk1004/Head-Shot-Arena/tree/v5)

Made with ❤️ by 하늘
