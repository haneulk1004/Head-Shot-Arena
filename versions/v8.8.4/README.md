# HEAD-SHOT ARENA · V8.8.4

보스 보상으로 여러 레벨을 넘을 때 강화 선택을 순서대로 표시한다. 보스 처치 즉시 대기 시간을 60초로 갱신한다. 일반 아이템은 전투가 진행되는 동안에만 5초간 유지된다.

이 폴더에서 `python3 -m http.server 8080 --directory dist`를 실행하고 [생존 모드](http://localhost:8080/) 또는 [보스전](http://localhost:8080/#boss)을 연다. `dist` 전체를 함께 배포한다. [음원 출처](AUDIO-CREDITS.md)

```sh
node tools/build-boss.cjs
node tools/bank.cjs --check
for t in tests/*.cjs; do node "$t" || exit 1; done
```
