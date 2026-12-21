# HEAD-SHOT ARENA · V9.0.0 개발판

[실행 파일 ZIP 다운로드](https://github.com/haneulk1004/Head-Shot-Arena/raw/arena-v9-dev/versions/v9.0.0/Head-Shot-Arena-v9.0.0.zip)

압축을 풀고 `index.html`을 연다. 전환을 빨리 보려면 `boss-start.html`을 열고 보스전을 시작한다. WebGL 지원 브라우저가 필요하다. 로컬 파일 실행이 제한되는 경우 아래 HTTP 실행 방법을 사용한다.

- WASD 또는 방향키로 이동한다. 숫자 1~4로 세이버, 권총, 라이플, 스컬을 선택한다. 스컬에서 4를 다시 누르면 머리를 던진다.
- 무기 공장에서 인페르노를 처치하고 강화 선택을 마치면 코어가 자동으로 접근한다. 전환 중 적 공격과 보스 타이머가 멈춘다.
- 용광로 제철소는 12개 구조물과 6개 폭발물 통이 있는 두 번째 전장이다. 주황색 격자는 걸어서 통과할 수 있다. 점수, 레벨, 강화, 무기와 탄약은 유지된다.
- 제철소에서 60초 후 인페르노가 다시 등장한다. 이후 제철소에서 생존전이 이어진다. 재도전하면 무기 공장으로 돌아간다. 전용 신규 보스는 이번 범위에 포함되지 않는다.

## 수정 및 검증

[이전 패치](../v8.8.4/)의 연속 레벨업, 아이템 수명, 보스 대기 표시 수정을 포함한다. 전환 검사는 `tests/stage90.cjs`에서 실행한다. Node.js 테스트는 실제 GPU 화면과 오디오 출력을 검사하지 않는다.

이 폴더에서 `python3 -m http.server 8080 --directory dist`를 실행하고 [생존 모드](http://localhost:8080/) 또는 [보스전](http://localhost:8080/#boss)을 연다. `dist` 전체를 함께 배포한다. [음원 출처](AUDIO-CREDITS.md)

```sh
node tools/build-boss.cjs
node tools/bank.cjs --check
for t in tests/*.cjs; do node "$t" || exit 1; done
```
