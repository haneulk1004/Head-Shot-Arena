# 새 캐릭터 모델 (제작 중)

직접 그린 그림에 맞춰 다시 만들고 있는 3D 캐릭터입니다. **아직 게임에는 들어가지 않았습니다.** 지금 플레이할 수 있는 버전은 [v9.38.0](../versions/v9.38.0/)이고, 그 안의 캐릭터는 이전 모습입니다.

![새 캐릭터 전체 모습](images/overview.jpg)

## 모델 파일

| 구분 | 캐릭터 | 파일 |
| --- | --- | --- |
| 플레이어 | 미니봇 (권총, 세이버, 라이플, 개틀링, 매그넘 머리) | [minibot.glb](models/minibot.glb) |
| 일반 적 | 추격형 | [chaser.glb](models/chaser.glb) |
| 일반 적 | 자폭형 | [bomber.glb](models/bomber.glb) |
| 일반 적 | 고속형 | [fast.glb](models/fast.glb) |
| 일반 적 | 중장갑형 | [heavy.glb](models/heavy.glb) |
| 일반 적 | 치유형 | [healer.glb](models/healer.glb) |
| 일반 적 | 저격형 | [sniper.glb](models/sniper.glb) |
| 보스 | 인페르노 | [inferno.glb](models/inferno.glb) |
| 보스 | 몰튼 타이탄 | [titan.glb](models/titan.glb) |
| 보스 | 볼트 레비아탄 | [volt.glb](models/volt.glb) |
| 보스 | 네메시스 | [nemesis.glb](models/nemesis.glb) |
| 보스 | 글라시어 (기본, 냉기포, 드릴, 얼음 미사일 머리) | [glacier.glb](models/glacier.glb) |

미니봇과 글라시어 파일에는 무기 머리가 모두 겹쳐 들어 있습니다. 이름이 `head_`로 시작하는 부품 중 필요한 머리만 켜서 쓰세요.

## 그림과 비교

노란 칸이 원본 그림입니다.

- [미니봇과 무기 머리](images/minibot.jpg)
- [일반 적](images/enemies.jpg)
- [보스](images/bosses.jpg)

## 진행 상태

- 확정: 미니봇의 몸과 권총 머리
- 확인 중: 미니봇의 나머지 무기 머리, 일반 적, 보스. 그림에 없는 옆과 뒤는 바뀔 수 있습니다.
- 남은 일: 움직임 연결, 게임 화면에서 확인, 게임에 적용
