# Head-Shot Arena · 아레나 생존 모드 v9.4.1

**[게임 시작](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=941)** · [레비아탄 연습](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=941#volt) · [폭주 연습](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=941#rage-volt) · [무기 진화 연습](https://head-shot-arena-91-haneul.haneulk1004.chatgpt.site/?v=941#growth)

무기 공장과 용광로 제철소를 지나 세 번째 전장 **고전압 발전소**에서 볼트 레비아탄에 도전하세요. 휴대폰에서는 왼쪽을 드래그해 이동하고, 하단의 고정 버튼으로 이동 중에도 무기를 바꿀 수 있습니다.

## 조작

| 기능 | PC | 휴대폰 |
| --- | --- | --- |
| 이동 | WASD 또는 방향키 | 왼쪽 화면 드래그 |
| 무기 변경 | 1 세이버, 2 권총, 3 라이플, 4 스컬 | 하단 무기 터치 |
| 스컬 투척 | 스컬 선택 후 4 재입력 | 스컬 버튼 다시 터치 |
| 레벨업 | 강화 카드 클릭 | 강화 카드 터치 |

사거리 안의 적을 자동으로 조준하고 공격합니다. 전체 화면을 지원하는 모바일 브라우저에서는 전투 중 오른쪽 위 버튼으로 전환하세요.

## 버전 보관

웹 링크는 현재 서비스로 연결됩니다. 이 버전을 그대로 실행하려면 [독립 실행 HTML](dist/index.html)을 저장해 브라우저로 여세요.

- [v9.4.1 모바일 조작 및 최적화](V9.4.1.md)
- [v9.4.0 스테이지 3 및 보스 패턴](V9.4.0.md)
- [이전 버전 v9.3.1](../v9.3.1/)
- [오디오 출처](AUDIO-CREDITS.md)

## 테스트

이 폴더에서 Node.js로 실행합니다.

```sh
node tests/mobile941.cjs
node tests/stage90.cjs
node tests/volt940.cjs
node tests/volt940.cjs '#rage-volt'
```

모의 터치와 게임 로직 검사입니다. 실기기별 성능과 발열은 별도 확인이 필요합니다.
