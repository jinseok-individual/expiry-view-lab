# 유통기한 임박 품목 화면 (걷는 뼈대 v0.1.0)

**완성본 사이트:** https://jinseok-individual.github.io/expiry-view-lab/ (FDE 계정의 완성본 주소입니다)

> 합성(지어낸) 샘플 데이터만 씁니다. 공개 저장소이며 회사 자료·실명·비밀값은 없습니다.

## ① 무엇을 하는 화면인가
- 기준일을 고르면, 유통기한이 **기준일 −3일부터 +5일까지**(양쪽 당일 포함)인 품목만 보입니다.
- 이른 날짜 먼저, 같은 날짜는 이름 가나다순입니다. 기준일보다 이른 품목은 줄마다 「기한 지남」 글자와 연한 배경색이 붙습니다.
- 기준일이 비어 있으면 「기준일을 고르세요」, 범위 안에 품목이 없으면 「해당 품목 없음」이 보입니다.
- 이름이나 유통기한이 비었거나 `YYYY-MM-DD` 형식이 아닌 줄은 목록에서 빠지고, 「n줄 제외」와 이유가 보입니다. 같은 줄이 두 번 있으면 둘 다 보입니다.
- 화면 위쪽 「데이터」 칸에서 「샘플 6줄」과 「잘못된 줄 시험 4줄」을 바꿔 볼 수 있습니다.

## ② 내 계정으로 가져가 켜는 법
1. 이 저장소 오른쪽 위 **Fork**를 눌러 내 계정으로 가져갑니다.
2. 내 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
3. **Actions** 탭에 들어가 초록 버튼 「I understand my workflows, go ahead and enable them」을 누릅니다. 그래도 왼쪽 목록의 **deploy**가 Disabled이면, deploy를 눌러 나오는 **Enable workflow**를 한 번 더 누릅니다. (이 단계를 빼면 4번의 Run workflow가 보이지 않을 수 있습니다.)
4. 왼쪽 **deploy**를 눌러 오른쪽 위 **Run workflow**를 누르고, 창 안의 초록 **Run workflow**를 한 번 더 누릅니다.
5. 2~3분 뒤 `https://<내 계정>.github.io/expiry-view-lab/` 를 엽니다. (처음에 옛 화면이 보이면 Ctrl+F5로 강력 새로고침합니다.)

## ③ 무엇이 언제 자동으로 도는가
- `main`에 올리거나 Actions에서 Run workflow를 누를 때마다 `docs` 폴더가 사이트로 올라갑니다(워크플로 이름: deploy).
- 예약 실행, 자동 검사, 실패 알림은 아직 없습니다(Sprint 6 이후 후보).

## ④ 규칙이 어디 있나
- 보이는 범위·정렬·제외 규칙: `docs/process.js`
- 샘플 데이터: `docs/data/items.csv`(6줄), `docs/data/items-bad.csv`(잘못된 줄 4줄)
- 요구 이슈 35·36·37번의 손 정답 3줄 확인: `node tests/check.js` (손 정답 1·2·3번을 그대로 비교합니다)
- 요구 정본: https://github.com/fridge-keeper-26/yadok-2026/blob/main/december/requirements.md

