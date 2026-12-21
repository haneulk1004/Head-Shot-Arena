# 아레나 개발 도구

[MengTo/Skills 원본](https://github.com/MengTo/Skills/tree/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills/game-development) · [MIT 라이선스](skills/LICENSE) · Copyright (c) 2026 Meng To

[작업별 적용 기준](../AGENTS.md)에 연결된 아홉 문서와 참조 자료, 예제 의존 파일을 위 커밋에서 가져왔다. 갱신할 때는 원본과 변경점을 비교하고 라이선스와 참조 경로를 점검한 뒤 커밋 링크를 바꾼다. 게임 배포 폴더에는 포함하지 않는다.

## 예제 테스트

저장소 루트에서 Node.js 18 이상으로 실행한다.

```sh
node --test .agents/skills/*/scripts/*.test.mjs
```

보스, 영상 동작, 맵, 효과의 예제 테스트 33개를 Node.js 24에서 확인했다. 나머지 다섯 문서는 게임 화면과 소리를 직접 평가할 때 사용한다.

## 선택 검사

Three.js ES 모듈 경로를 실제 로컬 경로로 바꾼다. 통합 점검에서는 r160으로 두 리그와 다섯 지형을 검사했다. 영상 분석에는 FFmpeg와 FFprobe, 로컬 영상, 아직 존재하지 않는 출력 폴더가 필요하다.

```sh
cd .agents/skills
node video-to-animations/scripts/check-rig.mjs /path/to/three.module.mjs
node procedural-dungeons/scripts/check-scene.mjs /path/to/three.module.mjs
node video-to-animations/scripts/study.mjs /path/to/clip.mp4 /tmp/arena-study-new
```

영상 분석 결과의 `index.html`에서 자세를 비교하고 `frames.json`에서 시간을 확인한다. 원본 영상과 분석 결과는 자동으로 커밋하지 않는다.
