# HEAD-SHOT ARENA · 아레나 생존 모드

## 작업 범위

- 작업 전 브랜치와 대상 버전 README를 확인한다. 보관된 v8.8.3을 기준으로 새 버전은 별도 경로에서 작업한다. 제품 방향, 스테이지 구성, 주요 디자인 변경은 시안을 제시하고 소유자가 선택한 뒤 구현한다.
- 로봇 머리가 무기로 변하는 구조를 유지한다. 연출 변경 시 공격 수치와 타이밍을 보존한다. v8.8.3에서는 인페르노 개틀링이 7발씩 3회 발사하며 기본 피해는 12다. 처치 60초 후 같은 공장에 재등장한다.
- 아래에서 작업과 관련된 문서를 먼저 읽고 필요한 예제만 사용한다. 예제 세계관과 수치를 게임 규칙으로 취급하지 않는다. 유료 서비스가 필요한 경우 먼저 선택지를 제시한다.

## 작업별 지침

| 문서 | 작업 | 확인할 내용 |
| --- | --- | --- |
| [game-bosses](.agents/skills/game-bosses/SKILL.md) | 보스 공격과 페이즈 | `tools/boss-engine.js`에서 조준 고정, 피해 구간, 반격 가능 시점을 기록한다. 엄폐·회피·중단·처치 시 중복 피해와 잔류 공격을 확인한다. |
| [video-to-animations](.agents/skills/video-to-animations/SKILL.md) | 동작과 발사 시점 | 영상의 준비·발사·접촉·복귀 시점을 게임 시간에 맞춘다. 관찰과 새로 설계한 동작을 구분하고 0.5배속에서도 검증한다. |
| [procedural-dungeons](.agents/skills/procedural-dungeons/SKILL.md) | 맵과 스테이지 | 동일한 시드로 배치를 재현한다. 타이탄 크기까지 고려해 이동 경로, 보스 출현 공간과 우회로를 검사한다. 전환 시 보상 중복과 이전 맵 충돌을 확인한다. |
| [game-vfx](.agents/skills/game-vfx/SKILL.md) | 전투 효과 | 총구, 궤적, 충돌점과 피해 기록을 비교한다. 반복 발사와 공격 취소 후 효과가 남는지 확인한다. |
| [character-rig](.agents/skills/character-rig/SKILL.md) | 로봇 관절 | 무기 머리가 바뀔 때 목 연결점과 발사 위치를 확인한다. 세 기체와 네 무기 조합을 이동 중에도 비교한다. |
| [aaa-realism-persistence](.agents/skills/aaa-realism-persistence/SKILL.md) | 화면 품질 | 같은 카메라와 입력으로 변경 전후를 비교한다. 적탄 가독성, 프레임 시간과 남은 문제를 기록한다. |
| [site-3d-game-structures](.agents/skills/site-3d-game-structures/SKILL.md) | 공장 구조물 | `tools/factory.js`의 구조물 외형과 충돌 범위를 맞춘다. 벽 모서리, 좁은 길, 카메라 가림을 점검한다. |
| [design-glass-game-hud](.agents/skills/design-glass-game-hud/SKILL.md) | 전투 HUD | 용광로와 어두운 바닥에서 탄약과 경고를 읽어 본다. 좁은 화면과 키보드 포커스, 입력 가로채기를 확인한다. |
| [author-game-foley](.agents/skills/author-game-foley/SKILL.md) | 사운드 | 발사·충돌·변신 이벤트에 소리를 맞춘다. 연사 시 동시 재생 수, 음소거와 탭 복귀를 확인하고 음원 출처를 기록한다. |

## 게임 변경 검증

대상 버전 폴더에서 실행한다. v8.8.3의 [실행 안내](versions/v8.8.3/README.md)를 기준으로 새 버전의 경로와 명령을 확인한다. 보스·훈련·공장 소스 변경 시 `node tools/build-boss.cjs`, 음원 변경 시 `node tools/bank.cjs`로 해당 결과물을 갱신한다.

```sh
node tools/bank.cjs --check || exit 1
for t in tests/*.cjs; do node "$t" || exit 1; done
python3 -m http.server 8080 --directory dist
```

- WebGL 브라우저에서 루트 화면의 WASD·방향키 이동, 1~4 무기 전환과 스컬 선택 후 4키를 다시 눌러 던지는 동작을 확인한다. `/#map`에서 지형을 보고 `/#boss`에서 실제 전투를 검증한다. `/boss.html#gatling`에서 훈련과 본편의 발사 동작을 비교한다.
- 변경한 동작의 재현 절차, 통과·실패·미검증 항목을 구분해 보고한다. [스킬 예제 검사](.agents/README.md)는 게임 검사와 따로 기록한다.
