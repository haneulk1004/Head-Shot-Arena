# 아레나 생존 모드 v9.10.0 · 보스 파괴와 기체 진화

**[게임 바로 시작](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=9100)** · [버전 설명](https://github.com/haneulk1004/Head-Shot-Arena/blob/arena-v9-dev/versions/v9.10.0/V9.10.0.md) · [실행 파일](https://github.com/haneulk1004/Head-Shot-Arena/blob/arena-v9-dev/versions/v9.10.0/dist/index.html)

보스를 쓰러뜨리면 코어가 플레이어에게 흡수되고, 장갑과 무기 머리가 새 기체에 맞게 재조립됩니다. 약 4초간 전투가 멈추며 연출을 건너뛰어도 진화와 레벨업 보상을 받습니다.

| 보스 | 처치 후 변화 | 바로 체험 |
| --- | --- | --- |
| 인페르노 | 미니봇 → 하이브리드 | [장갑 결합](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=9100#evo1) |
| 몰튼 타이탄 | 하이브리드 → 타이탄 | [중장갑 착지](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=9100#evo2) |
| 볼트 레비아탄 | 타이탄 → 오버로드 | [공중 각성](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=9100#evo3) |
| 네메시스 | 오버로드 유지 및 체력 회복 | [코어 재충전](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=9100#evo4) |

체험 링크에서 시작 버튼을 누르면 보스 처치 장면부터 재생됩니다. 체험 점수는 일반 최고 기록에 반영되지 않습니다.

## 조작 방법

- PC에서는 WASD 또는 방향키로 이동하고 1~4로 세이버, 권총, 라이플, 스컬을 선택합니다.
- 모바일에서는 왼쪽을 드래그해 이동하고 하단 무기 버튼을 누릅니다. 스컬은 선택한 뒤 한 번 더 누르면 머리를 던집니다.
- P, Esc 또는 화면 우측 상단 버튼으로 멈춥니다. 일시정지 화면에서 현재 기체와 무기 분기를 확인할 수 있습니다.
- Enter, Space 또는 건너뛰기 버튼으로 연출을 마칩니다. 다음 구역 진입 직후 1.4초 동안 피해를 받지 않습니다.

## 보관판 실행과 테스트

웹 링크는 현재 서비스로 연결됩니다. 이 버전을 그대로 실행하려면 [독립 실행 HTML](dist/index.html)을 저장해 브라우저로 여세요. Node.js에서 이 폴더를 기준으로 다음 명령을 실행하면 진화 및 스테이지 진행을 검사합니다.

```sh
for i in 1 2 3 4; do node tests/evolution990.cjs "#evo$i"; done
node tests/stage90.cjs
```

[보스 파괴](V9.10.0.md) · [기체 진화](V9.9.0.md) · [보스 등장과 일시정지](V9.8.3.md) · [오디오 출처](AUDIO-CREDITS.md) · [이전 보관판](../v9.5.0/)
