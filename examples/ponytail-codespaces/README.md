# Ponytail Codespaces Sample

요즘 GitHub 트렌딩에서 뜨거운 **DietrichGebert/ponytail**의 핵심 아이디어를
Codespaces에서 1분 만에 테스트해보는 샘플입니다.

> "가장 게으른 시니어 개발자처럼 생각하라. 최고의 코드는 안 쓴 코드다."

## Codespaces에서 실행

1. GitHub 저장소에서 **Code → Codespaces → Create codespace on main** 클릭
2. 터미널에서 아래 실행

```bash
cd examples/ponytail-codespaces
npm start
npm test
```

## 무엇을 비교하나요?

- `src/overbuilt.js` — 할인 계산 하나에 팩토리와 클래스 4개를 만든 과한 버전
- `src/ponytail.js` — 객체 하나와 함수 하나로 끝낸 버전
- `test/price.test.js` — 두 버전의 결과가 같음을 검증

AI에게 코드를 시킬 때 "새 프레임워크 만들지 말고, 가장 단순하게" 라고
요청하는 습관을 체험하는 것이 목적입니다.
