# TEATORY 외부 URL 검수 대상 목록

기준: 2026-12-05, 20261205spec에서 앞서 추출한 URL 및 원본 포지셔닝맵 HTML.

- 리서치 출처: 27개 URL (B03, B04는 각각 2개 출처).
- 경쟁사: 100개 브랜드, 고유 URL 99개. 난케이 포터리와 아즈마야는 동일 URL을 사용한다.
- 합계: 고유 외부 URL 126개. Figma 내부 링크 및 이미지 주소 제외.
- 기존 주소를 보존했으며 이 파일은 접속 검수 결과가 아닌 검수 대상 목록이다.

## Codex 실행 지시

Playwright MCP를 사용하여 아래 표의 URL 126개를 직접 방문한다. Figma 문서 또는 다른 MD 파일을 탐색하지 않는다. 우선 검수 표시가 있는 14개부터 시작한다. HTTP 상태 코드, 최종 URL, 제목, 실제 본문, 로그인·보안·지역 제한, 자료 일치 여부를 확인하고 실패 시 1회 재시도한다. 검색 결과는 공식 홈페이지와 구분한다. 확인하지 못한 항목은 미확인으로 표시하고 주소를 임의로 수정하지 않는다. 결과는 `TEATORY_URL_검수결과.md`에 저장한다. 검수 ID별 결과와 KST 검수 일시를 포함하고 전체 126개에 대한 완료·미완료 수를 보고한다.

## 1. 리서치 출처 (27개)

| 검수 ID | 자료 ID | 출처 | URL | 우선 검수 |
|---|---|---|---|---|
| URL-001 | M01 | 사람인 오설록 재무 | <https://m.saramin.co.kr/job-search/company-info-view/finance?csn=a3lBRzAwZ1BxTzZWMFRscVhBQkhjUT09&t_ref_content=generic> | 일반 |
| URL-002 | M02 | 사람인 브라운즈 재무 | <https://m.saramin.co.kr/job-search/company-info-view/finance?csn=RERvdEl5c0hZciswK2VVY0ZUdVZFUT09&t_ref_content=generic> | 우선 |
| URL-003 | M03 | 딜사이트 오설록 | <https://dealsite.co.kr/articles/162798> | 일반 |
| URL-004 | P01 | 정책브리핑 차산업 발전계획 | <https://www.korea.kr/briefing/pressReleaseView.do?newsId=156790737> | 우선 |
| URL-005 | M04 | KREI 차 산업 동향 | <https://www.krei.re.kr/foodInfo/page/306?cmd=view&pst=503856> | 일반 |
| URL-006 | E01 | 경인일보 여주 도자 | <https://www.kyeongin.com/article/1765345> | 우선 |
| URL-007 | E02 | 경북매일 이천 도자 | <https://kbmaeil.com/article/202303300358484> | 우선 |
| URL-008 | E03 | 경인일보 장작가마 | <https://www.kyeongin.com/article/1740214> | 우선 |
| URL-009 | P02 | 식약처 식품용 기구 규격 | <https://www.mfds.go.kr/brd/m_205/view.do?seq=14961> | 우선 |
| URL-010 | E04 | 경기일보 한국도자재단 | <https://www.kyeonggi.com/article/20260209580407> | 우선 |
| URL-011 | E05 | 공공데이터포털 | <https://www.data.go.kr/dcat/metadata/15128797> | 우선 |
| URL-012 | T01 | 파이낸셜뉴스 차 소비 트렌드 | <https://www.fnnews.com/news/202610281435467930> | 우선 |
| URL-013 | T03 | 한국경제 2030 차 소비 | <https://www.hankyung.com/article/202606048222g> | 일반 |
| URL-014 | T02 | Expert Market Research | <https://www.expertmarketresearch.com/ko/reports/south-korea-tea-market> | 일반 |
| URL-015 | T04 | 캐릿 차 문화 트렌드 | <https://www.careet.net/2029> | 우선 |
| URL-016 | R01 | 한국디자인리서치학회 | <https://d-research.or.kr/design/zine_view.php?wr_id=1901> | 일반 |
| URL-017 | R02 | 게이미피케이션 연구 | <https://doi.org/10.1007/s10648-019-09498-w> | 일반 |
| URL-018 | B01 | 브라운즈 공식 소개 | <https://brownze.co.kr/aboutbrownze> | 일반 |
| URL-019 | B03 | Design+ 델픽 | <https://design.co.kr/article/19285/> | 일반 |
| URL-020 | B03 | 헤럴드경제 협업 기사 | <https://biz.heraldcorp.com/article/10805129> | 우선 |
| URL-021 | B04 | 헤이팝 맥파이앤타이거 | <https://heypop.kr/?p=5771> | 우선 |
| URL-022 | B04 | Design+ 맥파이앤타이거 | <https://design.co.kr/article/162666/> | 일반 |
| URL-023 | B05 | KINTO 공식 소개 | <https://kinto-usa.com/pages/company> | 일반 |
| URL-024 | D01 | MyTeaPal | <https://myteapal.com/> | 일반 |
| URL-025 | B02 | 코오롱몰 브라운즈 | <https://www.kolonmall.com/Brands/brownze> | 일반 |
| URL-026 | D02 | Tea 앱스토어 | <https://apps.apple.com/kr/app/tea/id397979692> | 우선 |
| URL-027 | D03 | 다루 앱스토어 | <https://apps.apple.com/us/app/-/id6499268072> | 우선 |

## 2. 경쟁사 사이트 (99개 고유 URL / 100개 브랜드)

| 검수 ID | 원본 번호 | 브랜드 | 국가 | 분류 | URL | 링크 유형 |
|---|---|---|---|---|---|---|
| URL-028 | 5 | 브라운즈 | 한국 | 다구·티웨어 | <https://www.brownze.co.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-029 | 29 | 차예마을 | 한국 | 다구·티웨어 | <https://www.chaye.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-030 | 51 | 킨토 (KINTO) | 일본 | 다구·티웨어 | <https://kinto.co.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-031 | 52 | 하리오 (HARIO) | 일본 | 다구·티웨어 | <https://www.hario.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-032 | 61 / 66 | 난케이 포터리 / 아즈마야 | 일본 / 일본 | 다구·티웨어 / 다구·티웨어 | <https://fareastteacompany.com/collections/tea-ware> | 웹사이트 (공식 여부 검수 대상) |
| URL-033 | 64 | 이와츄 | 일본 | 다구·티웨어 | <https://iwachu.co.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-034 | 65 | 오이겐 | 일본 | 다구·티웨어 | <https://oigen.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-035 | 67 | 사마도요 | 중국 | 다구·티웨어 | <https://samadoyo.shop/> | 웹사이트 (공식 여부 검수 대상) |
| URL-036 | 75 | Jing Tea Shop | 중국 | 다구·티웨어 | <https://www.jingteashop.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-037 | 76 | Teaware.house | 중국 | 다구·티웨어 | <https://teaware.house/> | 웹사이트 (공식 여부 검수 대상) |
| URL-038 | 86 | Crimson Lotus Tea | 미국 | 다구·티웨어 | <https://crimsonlotustea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-039 | 87 | Red Blossom Tea Company | 미국 | 다구·티웨어 | <https://redblossomtea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-040 | 88 | Song Tea & Ceramics | 미국 | 다구·티웨어 | <https://songtea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-041 | 90 | Tea and Whisk | 미국 | 다구·티웨어 | <https://teaandwhisk.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-042 | 97 | Mei Leaf | 영국 | 다구·티웨어 | <https://meileaf.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-043 | 99 | The Chinese Tea Company | 영국 | 다구·티웨어 | <https://the-chinese-tea-company.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-044 | 1 | 알디프 | 한국 | 차·티 전문 | <https://altdif.com/shopinfo/company.html> | 웹사이트 (공식 여부 검수 대상) |
| URL-045 | 2 | 오설록 | 한국 | 차·티 전문 | <https://www.osulloc.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-046 | 3 | 부부티하우스 | 한국 | 차·티 전문 | <https://www.bubuti.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-047 | 4 | 오후반차 | 한국 | 차·티 전문 | <https://ohubancha.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-048 | 10 | 델픽 | 한국 | 차·티 전문 | <https://delphic.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-049 | 11 | 맥파이앤타이거 | 한국 | 차·티 전문 | <https://magpie-and-tiger.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-050 | 30 | 쌍계명차 | 한국 | 차·티 전문 | <https://www.sktea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-051 | 31 | 티젠 | 한국 | 차·티 전문 | <https://www.teazen.co.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-052 | 32 | 녹차원 | 한국 | 차·티 전문 | <https://www.nokchawon.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-053 | 33 | 담터 | 한국 | 차·티 전문 | <https://www.damtuh.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-054 | 34 | 다농원 | 한국 | 차·티 전문 | <https://www.google.com/search?q=다농원+차+공식몰> | 검색 결과 (공식 주소 미확인) |
| URL-055 | 35 | 화개제다 | 한국 | 차·티 전문 | <https://www.hwagae.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-056 | 36 | 보향다원 | 한국 | 차·티 전문 | <https://www.google.com/search?q=보향다원+공식몰> | 검색 결과 (공식 주소 미확인) |
| URL-057 | 37 | 대한다업 | 한국 | 차·티 전문 | <https://www.google.com/search?q=대한다업+공식사이트> | 검색 결과 (공식 주소 미확인) |
| URL-058 | 38 | 티트라 | 한국 | 차·티 전문 | <https://www.google.com/search?q=티트라+브랜드+차> | 검색 결과 (공식 주소 미확인) |
| URL-059 | 39 | 힛더티 | 한국 | 차·티 전문 | <https://hitthetea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-060 | 40 | 티퍼런스 | 한국 | 차·티 전문 | <https://tefference.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-061 | 41 | 티에리스 | 한국 | 차·티 전문 | <https://www.google.com/search?q=티에리스+차+브랜드> | 검색 결과 (공식 주소 미확인) |
| URL-062 | 42 | 차차티클럽 | 한국 | 차·티 전문 | <https://www.google.com/search?q=차차티클럽> | 검색 결과 (공식 주소 미확인) |
| URL-063 | 43 | 산수화티하우스 | 한국 | 차·티 전문 | <https://www.google.com/search?q=산수화티하우스> | 검색 결과 (공식 주소 미확인) |
| URL-064 | 44 | 다전 | 한국 | 차·티 전문 | <https://www.google.com/search?q=다전+차+브랜드> | 검색 결과 (공식 주소 미확인) |
| URL-065 | 45 | 백년다원 | 한국 | 차·티 전문 | <https://www.google.com/search?q=백년다원+차> | 검색 결과 (공식 주소 미확인) |
| URL-066 | 46 | 티소믈리에 연구원 | 한국 | 차·티 전문 | <https://www.google.com/search?q=한국티소믈리에연구원+차> | 검색 결과 (공식 주소 미확인) |
| URL-067 | 53 | 잇포도 | 일본 | 차·티 전문 | <https://www.ippodo-tea.co.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-068 | 54 | 마루큐 코야마엔 | 일본 | 차·티 전문 | <https://www.marukyu-koyamaen.co.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-069 | 55 | 나카무라 토키치 | 일본 | 차·티 전문 | <https://www.tokichi.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-070 | 56 | 후쿠주엔 | 일본 | 차·티 전문 | <https://www.fukujuen.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-071 | 57 | 츠지리 | 일본 | 차·티 전문 | <https://www.tsujiri.co.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-072 | 58 | 이토엔 | 일본 | 차·티 전문 | <https://www.itoen.co.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-073 | 59 | 루피시아 | 일본 | 차·티 전문 | <https://www.lupicia.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-074 | 60 | 사쿠라이 재패니즈 티 익스피리언스 | 일본 | 차·티 전문 | <https://sakurai-tea.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-075 | 68 | 바마차업 | 중국 | 차·티 전문 | <https://www.bamatea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-076 | 69 | 텐푸 / 천복명차 | 중국 | 차·티 전문 | <https://www.tenfu.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-077 | 70 | 샤오관차 | 중국 | 차·티 전문 | <https://www.xiaoguantea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-078 | 71 | 차리 (CHALI) | 중국 | 차·티 전문 | <https://www.chali.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-079 | 72 | 대익차 | 중국 | 차·티 전문 | <https://www.dayitea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-080 | 73 | 하관타차 | 중국 | 차·티 전문 | <https://www.xgtea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-081 | 74 | TeaVivre | 중국 | 차·티 전문 | <https://www.teavivre.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-082 | 77 | Rishi Tea & Botanicals | 미국 | 차·티 전문 | <https://rishi-tea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-083 | 78 | Harney & Sons | 미국 | 차·티 전문 | <https://www.harney.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-084 | 79 | Art of Tea | 미국 | 차·티 전문 | <https://www.artoftea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-085 | 80 | Tea Forté | 미국 | 차·티 전문 | <https://teaforte.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-086 | 81 | Smith Teamaker | 미국 | 차·티 전문 | <https://www.smithtea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-087 | 82 | The Tea Spot | 미국 | 차·티 전문 | <https://www.theteaspot.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-088 | 83 | TeaSource | 미국 | 차·티 전문 | <https://www.teasource.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-089 | 84 | Adagio Teas | 미국 | 차·티 전문 | <https://www.adagio.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-090 | 85 | Verdant Tea | 미국 | 차·티 전문 | <https://verdanttea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-091 | 89 | Tea Drunk | 미국 | 차·티 전문 | <https://www.tea-drunk.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-092 | 91 | Fortnum & Mason | 영국 | 차·티 전문 | <https://www.fortnumandmason.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-093 | 92 | Whittard of Chelsea | 영국 | 차·티 전문 | <https://www.whittard.co.uk/> | 웹사이트 (공식 여부 검수 대상) |
| URL-094 | 93 | Twinings | 영국 | 차·티 전문 | <https://twinings.co.uk/> | 웹사이트 (공식 여부 검수 대상) |
| URL-095 | 94 | teapigs | 영국 | 차·티 전문 | <https://www.teapigs.co.uk/> | 웹사이트 (공식 여부 검수 대상) |
| URL-096 | 95 | Bird & Blend Tea Co. | 영국 | 차·티 전문 | <https://www.birdandblendtea.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-097 | 96 | Postcard Teas | 영국 | 차·티 전문 | <https://www.postcardteas.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-098 | 98 | What-Cha | 영국 | 차·티 전문 | <https://what-cha.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-099 | 100 | Rare Tea Company | 영국 | 차·티 전문 | <https://rareteacompany.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-100 | 6 | 부부웍 | 한국 | 도예·공예 | <https://smartstore.naver.com/boubouworks> | 판매 플랫폼 |
| URL-101 | 12 | 정가로이 김길산 | 한국 | 도예·공예 | <https://www.instagram.com/jeong_garoi_pottery/> | SNS |
| URL-102 | 13 | 모멘텀 김응철 | 한국 | 도예·공예 | <https://www.instagram.com/kim_eung_chul/> | SNS |
| URL-103 | 14 | 다하랑 | 한국 | 도예·공예 | <https://www.instagram.com/dahalang_insta/> | SNS |
| URL-104 | 15 | 토림도예 | 한국 | 도예·공예 | <https://www.torim.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-105 | 16 | 비에베르 | 한국 | 도예·공예 | <https://www.instagram.com/verrevie/> | SNS |
| URL-106 | 17 | 오월도자기 | 한국 | 도예·공예 | <https://www.instagram.com/may_ceramic/> | SNS |
| URL-107 | 18 | 다움 | 한국 | 도예·공예 | <https://smartstore.naver.com/zizig> | 판매 플랫폼 |
| URL-108 | 19 | 광주요 | 한국 | 도예·공예 | <https://www.kwangjuyo.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-109 | 20 | 이도 (YIDO) | 한국 | 도예·공예 | <https://www.yido.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-110 | 21 | 소일베이커 | 한국 | 도예·공예 | <https://soilbaker.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-111 | 22 | 무자기 | 한국 | 도예·공예 | <https://mujagi.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-112 | 23 | 오덴세 | 한국 | 도예·공예 | <https://www.odenseofficial.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-113 | 24 | 한국도자기 | 한국 | 도예·공예 | <https://www.hankook.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-114 | 25 | 행남자기 | 한국 | 도예·공예 | <https://www.google.com/search?q=행남자기+공식몰> | 검색 결과 (공식 주소 미확인) |
| URL-115 | 26 | 놋담 | 한국 | 도예·공예 | <https://notdam.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-116 | 27 | 지평도예 | 한국 | 도예·공예 | <https://www.google.com/search?q=지평도예+다구> | 검색 결과 (공식 주소 미확인) |
| URL-117 | 62 | 하사미 포슬린 | 일본 | 도예·공예 | <https://hasami-porcelain.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-118 | 63 | 1616 / arita japan | 일본 | 도예·공예 | <https://1616arita.jp/> | 웹사이트 (공식 여부 검수 대상) |
| URL-119 | 7 | 더스몰룸1984 | 한국 | 라이프스타일·편집 | <https://tsr1984.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-120 | 8 | TWL | 한국 | 라이프스타일·편집 | <https://twl-shop.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-121 | 9 | 챕터원 | 한국 | 라이프스타일·편집 | <https://chapterone.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-122 | 28 | 아토배기 | 한국 | 라이프스타일·편집 | <https://www.google.com/search?q=아토배기+도자기> | 검색 결과 (공식 주소 미확인) |
| URL-123 | 47 | 오브젝트 | 한국 | 라이프스타일·편집 | <https://www.insideobject.com/> | 웹사이트 (공식 여부 검수 대상) |
| URL-124 | 48 | 29CM | 한국 | 라이프스타일·편집 | <https://www.29cm.co.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-125 | 49 | 텐바이텐 | 한국 | 라이프스타일·편집 | <https://www.10x10.co.kr/> | 웹사이트 (공식 여부 검수 대상) |
| URL-126 | 50 | 오늘의집 | 한국 | 라이프스타일·편집 | <https://ohou.se/> | 웹사이트 (공식 여부 검수 대상) |

## 3. 결과 기록 기준

정상 접속 / 정상 리디렉션 / 접근 제한 / 주소 오류 / 자료 불일치 / 확인 불가. HTTP 200만으로 정상 본문 또는 자료 일치를 단정하지 않는다. 중복 주소는 한 번 검수하되 두 브랜드와의 관련성은 각각 판단한다.
