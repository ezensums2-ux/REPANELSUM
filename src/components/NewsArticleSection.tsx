import React, { useEffect } from 'react';
import articleImage from '../assets/images/NEWS-B.jpg';
import strapTestImage from '../assets/images/NEWS-BB.jpg';
import casualCollectionImage from '../assets/images/NEWS2-B.jpg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import lessThanIcon from '../assets/images/icon/less-than.svg';
import greaterThanIcon from '../assets/images/icon/greater-than.svg';
import { Footer } from './Footer';
import './NewsArticleSection.css';

export type NewsArticleId =
  | 'studio-y-capsule'
  | 'strap-test'
  | 'casual-collection'
  | 'press-forum'
  | 'notice-year-end';

interface NewsArticleSectionProps {
  articleId: NewsArticleId;
  onNewsListNavigate: () => void;
  onNewsNavigate: () => void;
  onArticleNavigate: (articleId: NewsArticleId) => void;
}

export const NewsArticleSection: React.FC<NewsArticleSectionProps> = ({
  articleId,
  onNewsListNavigate,
  onNewsNavigate,
  onArticleNavigate,
}) => {
  const isStudioArticle = articleId === 'studio-y-capsule';
  const isStrapTestArticle = articleId === 'strap-test';
  const isCollectionArticle = articleId === 'casual-collection';
  const isPressArticle = articleId === 'press-forum';
  const isNoticeArticle = articleId === 'notice-year-end';
  const title = isStudioArticle
    ? 'REPANELSUM × STUDIO Y: 강인한 소재와 섬세한 디자인의 만남, 우먼즈 캡슐 컬렉션'
    : isStrapTestArticle
      ? '폐자동차 안전벨트와 시트 원단을 활용한 스트랩 내구성 테스트 보고서'
      : isCollectionArticle
        ? '백팩부터 메신저백까지, 일상을 함께하는 모빌리티 자원 순환 2026 캐주얼 에디션 출시'
        : isPressArticle
          ? '업사이클링 브랜드 REPANELSUM, 글로벌 지속 가능 디자인 포럼 참가'
          : '[공지] 연말 배송 일정 및 고객 서비스 운영 안내';
  const date = isStudioArticle
    ? '2026.12.03'
    : isStrapTestArticle
      ? '2026.11.02'
      : isCollectionArticle
        ? '2026.11.27'
        : isPressArticle
          ? '2026.11.18'
          : '2026.11.10';
  const previousArticleId =
    articleId === 'strap-test' ? 'studio-y-capsule' : null;
  const nextArticleId = isStudioArticle ? 'strap-test' : null;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [articleId]);

  return (
    <>
      <main id="main-content" className="news-article-page">
        <div className="news-article-inner">
          <button
            type="button"
            className="news-article-back-link"
            onClick={onNewsListNavigate}
          >
            <img src={arrowIcon} alt="" />
            <span>STORIES &amp; NEWS</span>
          </button>

          <article>
            <div className="news-article-heading">
              <span className="news-article-badge">
                {isCollectionArticle
                  ? 'COLLECTION'
                  : isPressArticle
                    ? 'PRESS'
                    : isNoticeArticle
                      ? 'NOTICE'
                      : 'PROJECT'}
              </span>
              <h1>{title}</h1>
              <time
                dateTime={
                  isStudioArticle
                    ? '2026-12-03'
                    : isStrapTestArticle
                      ? '2026-11-02'
                      : isCollectionArticle
                        ? '2026-11-27'
                        : isPressArticle
                          ? '2026-11-18'
                          : '2026-11-10'
                }
              >
                {date}
              </time>
            </div>

            <hr className="news-article-divider news-article-heading-divider" />

            {!isPressArticle && !isNoticeArticle && (
              <img
                src={
                  isStudioArticle
                    ? articleImage
                    : isStrapTestArticle
                      ? strapTestImage
                      : casualCollectionImage
                }
                alt={title}
                className="news-article-image"
              />
            )}

            <div className="news-article-body">
              {isStudioArticle ? (
                <>
                  <p>
                    도로 위를 달리던 거친 산업 소재가 유연한 곡선과 선명한 색채를
                    입었습니다.
                    <br />
                    리패널썸(REPANELSUM)이 컨템포러리 액세서리 레이블 스튜디오
                    Y(STUDIO Y)와 함께 선보이는 첫 번째 우먼즈 캡슐 컬렉션을
                    공개합니다.
                  </p>
                  <p>
                    이번 컬렉션은 '견고함과 우아함의 균형'이라는 질문에서
                    출발했습니다.
                    <br />
                    수만 킬로미터의 비바람을 견딘 폐트럭 방수천의 묵직한 내구성은
                    그대로 유지하면서, 스튜디오 Y 특유의 정제된 비례감과 유려한
                    실루엣을 더해 일상 속 다양한 스타일링에 자연스럽게 스며드는
                    5가지 백 라인업을 완성했습니다.
                  </p>

                  <h2>세상에 단 하나뿐인 컬러와 텍스처의 변주</h2>
                  <p>
                    각각의 가방은 버려지는 방수천의 고유한 스크래치와 에이징 결을
                    살려 재단되어, 모든 제품이 세상에 단 하나뿐인 표정을
                    지닙니다.
                    <br />
                    강렬한 레드와 로열 블루, 산뜻한 버터 옐로우부터 차분한
                    아이보리와 라이트 그레이까지, 업사이클링 소재 특유의 깊이
                    있는 발색과 매트한 메탈 바 로고 디테일이 만나 감각적인 오브제
                    같은 존재감을 드러냅니다.
                  </p>

                  <h2>보이지 않는 곳까지 채운 모빌리티 자원 순환</h2>
                  <p>
                    겉감뿐만 아니라 가방의 내구성을 결정짓는 보이지 않는
                    디테일에도 모빌리티 폐자원을 치밀하게 설계했습니다.
                    <br />
                    내부 안감에는 고내구성·방오 기능을 갖춘 자동차 시트 자투리
                    원단을 적용해 소지품을 안전하게 보호하며, 손잡이와 모서리
                    보강재에는 폐자전거 내부 튜브와 폐안전벨트 웨빙을 활용해
                    가벼우면서도 형태가 쉽게 무너지지 않는 탄탄한 완성도를
                    구현했습니다.
                  </p>
                </>
              ) : isStrapTestArticle ? (
                <>
                  <p>
                    가방의 수명을 결정짓는 가장 핵심적인 요소는 하중이 집중되는
                    스트랩과 연결부의 내구성입니다.
                    <br />
                    리패널썸(REPANELSUM) R&amp;D 랩은 메인 겉감인 폐트럭
                    방수천의 견고함에 걸맞은 스트랩 시스템을 구축하기 위해,
                    폐자동차에서 수거한 고강도 안전벨트 웨빙과 시트 원단을 결합한
                    복합 스트랩의 물리적 내구성 테스트를 진행했습니다.
                  </p>
                  <p>
                    이번 연구는 단일 업사이클링 소재를 넘어 서로 다른 모빌리티
                    폐자원을 하이브리드 방식으로 결합했을 때, 실제 데일리 백 및
                    백팩 사용 환경에서 얼마나 안정적인 하중 분산과 착용감을
                    제공하는지 검증하는 데 목적을 두었습니다.
                  </p>

                  <h2>1. 인장 강도 및 반복 하중 테스트 결과</h2>
                  <p>
                    자동차 안전벨트는 본래 탑승자의 안전을 위해 수 톤의 순간
                    충격을 견디도록 설계된 고밀도 폴리에스터 직조 원단입니다.
                    <br />
                    리패널썸은 친환경 고압 스팀 세척과 자외선 살균을 마친
                    폐안전벨트 스트랩에 15kg의 수납 하중을 가한 상태로 10,000회
                    이상의 수직 진동 및 반복 인장 테스트를 실시했습니다.
                  </p>
                  <p>
                    테스트 결과, 봉제선 이탈이나 원단 늘어짐, 버클 체결부 변형이
                    전혀 발생하지 않았으며, 일반 시중 나일론 웨빙 대비 약 3.4배
                    높은 인장 강도를 유지하는 것으로 확인되었습니다.
                  </p>

                  <h2>2. 자동차 시트 원단 레이어링을 통한 착용감 개선</h2>
                  <p>
                    고밀도 안전벨트 단독 사용 시 발생할 수 있는 뻣뻣한 촉감과
                    어깨 배김 현상을 보완하기 위해, 스트랩 안쪽 면에는
                    폐자동차 시트에서 추출한 고탄성 원단과 쿠션 패딩을 이중
                    레이어링했습니다.
                  </p>
                  <p>
                    마찰 계수 및 통기성 평가 결과, 시트 원단 안감이 어깨 곡선을
                    따라 하중을 균일하게 분산시키며 의류와의 마찰로 인한 보풀
                    발생을 현저히 줄여주었습니다.
                    <br />
                    또한 시트 원단 특유의 오염 방지 가공층이 땀과 습기를 차단해
                    사계절 내내 쾌적한 착용감을 제공합니다.
                  </p>
                </>
              ) : isPressArticle ? (
                <>
                  <p>
                    모빌리티 폐기물에 새로운 디자인 가치를 부여하는 업사이클링
                    브랜드 리패널썸(REPANELSUM)이 지난 11월 14일부터 사일간 열린
                    '2026 글로벌 지속 가능 디자인 포럼(Global Sustainable Design
                    Forum)'에 공식 초청 브랜드로 참가해 순환 디자인 솔루션을
                    선보였습니다.
                  </p>
                  <p>
                    올해로 8회째를 맞이한 이번 포럼은 전 세계 친환경 소재 기업,
                    산업 디자이너, ESG 전문 기관이 한자리에 모여 산업 폐기물의
                    자원 순환 모델과 차세대 지속 가능 디자인의 방향성을 논의하는
                    자리입니다. 리패널썸은 메인 전시 섹션인 '서큘러 머티리얼
                    아카이브(Circular Material Archive)' 부스를 통해 국내
                    모빌리티 산업에서 발생하는 폐자재의 업사이클링 공정을
                    소개했습니다.
                  </p>

                  <h2>
                    도로 위의 폐기물에서 하이엔드 데일리 백으로, 아카이브 전시
                    호평
                  </h2>
                  <p>
                    현장 부스에서는 수거된 폐트럭 방수천의 고압 친환경 세척·선별
                    과정부터 자동차 시트 자투리 원단, 폐안전벨트, 자전거 내부
                    튜브가 하나의 견고한 가방으로 재탄생하는 전 과정을 입체적인
                    해부도(Anatomy) 인포그래픽과 실물 원단 샘플로 공개해 관람객과
                    해외 바이어들의 큰 주목을 받았습니다.
                  </p>
                  <p>
                    특히 전시 기간 중 진행된 '산업 폐기물과 패션의 지속 가능한
                    공존' 패널 세션에서 리패널썸 디자인 디렉터는 폐방수천 고유의
                    에이징 결을 살린 무작위 패턴 재단 방식과 화학 코팅을 배제한
                    고내구성 설계 노하우를 발표하며 업계 관계자들의 호평을
                    이끌어냈습니다.
                  </p>

                  <h2>글로벌 파트너십 확장과 자원 순환 생태계 구축</h2>
                  <p>
                    리패널썸은 이번 포럼 참가를 기점으로 국내 물류·자동차
                    산업군과의 폐자재 수거 파트너십을 한층 강화하는 한편, 해외
                    디자인 편집숍 및 친환경 라이프스타일 브랜드와의 B2B
                    컬래버레이션 논의를 본격화할 계획입니다. 앞으로도 단순한
                    재활용을 넘어 소재 본연의 강인함과 미학적 완성도를 모두 갖춘
                    제품으로 지속 가능한 일상의 기준을 제시하겠습니다.
                  </p>
                </>
              ) : isNoticeArticle ? (
                <>
                  <p>
                    안녕하세요, 모빌리티 자원 순환 브랜드
                    리패널썸(REPANELSUM)입니다.
                    <br />
                    한 해 동안 리패널썸의 지속 가능한 여정에 함께해 주신 고객
                    여러분과 파트너사 관계자분들께 깊이 감사드립니다.
                  </p>
                  <p>
                    연말 물류량 증가 및 공휴일 휴무로 인해 2026년 12월 말부터
                    2027년 1월 초까지의 제품 출고 및 고객 서비스(CS) 운영 일정을
                    아래와 같이 안내해 드립니다.
                    <br />
                    이용에 불편이 없으시도록 사전에 일정을 확인해 주시기 바랍니다.
                  </p>

                  <h2>1. 온라인 스토어 및 B2B 주문 배송 안내</h2>
                  <p>
                    • 연말 배송 마감일: 2026년 12월 29일(화) 오후 2시 결제 완료
                    건까지 당일 출고
                    <br />
                    • 출고 중단 기간: 2026년 12월 30일(수) ~ 2027년 1월 3일(일)
                    <br />
                    • 순차 출고 재개일: 2027년 1월 4일(월)부터 주문 순서대로
                    순차 발송
                  </p>
                  <p>
                    ※ 리패널썸의 모든 제품은 업사이클링 원단 특성상 수작업 검수를
                    거쳐 출고되므로, 연말 물류 집중 기간에는 평소보다 배송이
                    1~2일가량 추가 소요될 수 있습니다.
                    <br />
                    ※ 기업 단체 주문 및 커스텀 제작(B2B) 건은 별도 안내드린
                    납품 일정을 기준으로 정상 진행됩니다.
                  </p>

                  <h2>2. 고객 서비스(CS) 및 쇼룸 운영 안내</h2>
                  <p>
                    • 고객센터 휴무 기간: 2026년 12월 31일(목) ~ 2027년 1월
                    3일(일)
                    <br />
                    • 정상 상담 재개일: 2027년 1월 4일(월) 오전 10시부터 순차
                    답변
                    <br />
                    • 오프라인 쇼룸 운영: 12월 31일(목) 단축 운영(11:00~17:00),
                    1월 1일(금) 신정 당일 휴무
                  </p>
                  <p>
                    휴무 기간 중 접수된 1:1 게시판 문의 및 수선(A/S) 접수는 운영
                    재개일 이후 순차적으로 신속하게 안내해 드리겠습니다.
                  </p>
                  <p>
                    다가오는 새해에도 도로 위의 버려진 자원에 새로운 가치를 더하며,
                    더욱 견고하고 진정성 있는 제품으로 보답하겠습니다. 따뜻하고
                    평안한 연말 보내시길 바랍니다.
                  </p>
                  <p>감사합니다.</p>
                </>
              ) : (
                <>
                  <p>
                    매일의 일상 속에서 가장 자연스럽고 경쾌하게 자원 순환의 가치를
                    경험할 수 있는 새로운 라인업이 찾아왔습니다.
                    <br />
                    리패널썸(REPANELSUM)의 2026 시그니처 데일리 라인,
                    '캐주얼 에디션(Casual Edition)'을 정식 출시합니다.
                  </p>
                  <p>
                    이번 캐주얼 에디션은 출퇴근길부터 주말 아웃도어 활동까지
                    현대인의 다양한 라이프스타일을 아우르는 실용성에 초점을
                    맞췄습니다.
                    <br />
                    대용량 수납과 방수 성능을 극대화한 롤탑 백팩, 가벼운 외출에
                    최적화된 라운드 데일리 백팩, 어깨의 피로를 덜어주는
                    메신저백, 그리고 소지품을 콤팩트하게 담을 수 있는 미니
                    파우치까지 총 5종의 다채로운 카테고리로 구성되었습니다.
                  </p>

                  <h2>도시에 생동감을 더하는 사선 컬러 블록과 디테일</h2>
                  <p>
                    도로 위를 달리던 트럭 방수천 고유의 선명한 블루, 오렌지,
                    옐로우, 딥 그린 컬러를 과감한 사선(Diagonal) 패턴으로
                    배치하여, 자칫 무거울 수 있는 업사이클링 원단에 경쾌한
                    스트리트 무드를 불어넣었습니다. 세척과 선별 과정을 거쳐 원단
                    본연의 튼튼한 방수 기능과 탄탄한 텍스처를 고스란히 살렸으며,
                    전면에 부착된 블랙 직조 라벨로 리패널썸만의 아이덴티티를
                    완성했습니다.
                  </p>

                  <h2>일상에 최적화된 모빌리티 업사이클링 기술</h2>
                  <p>
                    기존 가방의 취약점인 스트랩과 모서리, 바닥면의 내구성을
                    모빌리티 폐기 자원으로 완벽하게 보강했습니다.
                    <br />
                    성인 하중을 견디는 폐자동차 안전벨트를 스트랩에 적용해 무거운
                    노트북이나 소지품을 넣어도 늘어짐 없이 어깨를 단단하게
                    지지하며, 마찰이 잦은 모서리와 하단에는 폐자전거 내부 고무
                    튜브를 덧대어 일상 속 오염과 마모로부터 가방을 안전하게
                    보호합니다.
                  </p>
                </>
              )}
            </div>

            <section className="news-article-spec" aria-labelledby="spec-title">
              <h2 id="spec-title">
                {isStudioArticle
                  ? 'COLLECTION SPECIFICATION'
                  : isStrapTestArticle
                    ? 'MATERIAL R&D TEST SUMMARY'
                    : isPressArticle
                      ? 'FORUM & EXHIBITION OVERVIEW'
                      : isNoticeArticle
                        ? 'YEAR-END SCHEDULE SUMMARY'
                        : 'COLLECTION SPECIFICATION'}
              </h2>
              <ul>
                {isStudioArticle ? (
                  <>
                    <li>
                      <strong>• 컬렉션명:</strong> REPANELSUM × STUDIO Y 우먼즈
                      캡슐 컬렉션 (총 5종)
                    </li>
                    <li>
                      <strong>• 메인 겉감:</strong> 폐트럭 고강도 방수천 (100%
                      Upcycled Waterproof Tarpaulin)
                    </li>
                    <li>
                      <strong>• 안감 및 보강재:</strong> 자동차 시트 자투리 원단
                      · 폐자전거 내부 튜브 엣지 마감
                    </li>
                    <li>
                      <strong>• 하드웨어:</strong> 무광 헤어라인 메탈 바 로고 및
                      리사이클 부자재
                    </li>
                    <li>
                      <strong>• 컬러 라인업:</strong> 크림 아이보리, 버터
                      옐로우, 비비드 레드, 로열 블루, 어반 그레이
                    </li>
                  </>
                ) : isStrapTestArticle ? (
                  <>
                    <li>
                      <strong>• 테스트 대상:</strong> 업사이클링 폐안전벨트 +
                      폐자동차 시트 원단 복합 스트랩 프로토타입
                    </li>
                    <li>
                      <strong>• 테스트 항목:</strong> 최대 하중 인장 강도,
                      10,000회 반복 진동 피로도, 의류 표면 마찰 마모도
                    </li>
                    <li>
                      <strong>• 핵심 검증 결과:</strong> 15kg 연속 하중 조건에서
                      봉제 변형 0%, 일반 나일론 대비 인장 강도 3.4배 우수
                    </li>
                    <li>
                      <strong>• 적용 제품군:</strong> 2026 캐주얼
                      에디션(백팩·메신저백) 및 전 라인업 숄더 스트랩 표준 적용
                    </li>
                  </>
                ) : isPressArticle ? (
                  <>
                    <li>
                      <strong>• 행사명:</strong> 2026 글로벌 지속 가능 디자인 포럼
                      (Global Sustainable Design Forum)
                    </li>
                    <li>
                      <strong>• 전시 섹션:</strong> 서큘러 머티리얼 아카이브
                      (Circular Material Archive) 특별관
                    </li>
                    <li>
                      <strong>• 주요 발표 주제:</strong> 모빌리티 산업
                      폐자원(방수천·시트·안전벨트·튜브)의 순환 설계 모델
                    </li>
                    <li>
                      <strong>• 전시 구성:</strong> 4대 업사이클링 소재 원단
                      아카이브, 가방 해부도 인포그래픽, 시그니처 컬렉션 8종
                    </li>
                  </>
                ) : isNoticeArticle ? (
                  <>
                    <li>
                      <strong>• 연말 출고 마감:</strong> 2026년 12월 29일(화)
                      14:00 이전 주문 건
                    </li>
                    <li>
                      <strong>• 배송 및 CS 휴무:</strong> 2026년 12월 30일(수) –
                      2027년 1월 3일(일)
                    </li>
                    <li>
                      <strong>• 업무 및 출고 재개:</strong> 2027년 1월 4일(월)
                      10:00 정상 운영
                    </li>
                    <li>
                      <strong>• 긴급 및 B2B 문의:</strong> 공식 홈페이지
                      '문의하기' 메뉴 또는 대표 이메일 접수
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <strong>• 컬렉션명:</strong> REPANELSUM 2026 캐주얼 에디션
                      (총 5종)
                    </li>
                    <li>
                      <strong>• 메인 소재:</strong> 폐트럭 고강도 컬러 방수천
                      (100% Upcycled Tarpaulin)
                    </li>
                    <li>
                      <strong>• 스트랩 및 웨빙:</strong> 폐자동차 고강도 안전벨트
                      (Upcycled Seatbelt)
                    </li>
                    <li>
                      <strong>• 보강 및 마감:</strong> 폐자전거 내부 고무 튜브
                      파이핑, 자동차 시트 자투리 안감
                    </li>
                    <li>
                      <strong>• 구성 라인업:</strong> 롤탑 백팩, 데일리 라운드
                      백팩, 메신저백(M/S), 다용도 미니 파우치
                    </li>
                    <li>
                      <strong>• 기능성:</strong> 100% 생활 방수, 노트북 수납
                      슬리브, 퀵 액세스 포켓 탑재
                    </li>
                  </>
                )}
              </ul>
            </section>

            <hr className="news-article-divider news-article-footer-divider" />

            <nav className="news-article-post-nav" aria-label="게시글 이동">
              <button
                type="button"
                className={`news-article-prev ${previousArticleId ? 'is-active' : 'is-disabled'}`}
                disabled={!previousArticleId}
                onClick={() => {
                  if (previousArticleId) onArticleNavigate(previousArticleId);
                }}
              >
                <img src={lessThanIcon} alt="" />
                <span>이전글</span>
              </button>
              <button
                type="button"
                className={`news-article-next ${nextArticleId ? 'is-active' : 'is-disabled'}`}
                disabled={!nextArticleId}
                onClick={() => {
                  if (nextArticleId) onArticleNavigate(nextArticleId);
                }}
              >
                <span>다음글</span>
                <img src={greaterThanIcon} alt="" />
              </button>
            </nav>

            <div className="news-article-list-action">
              <button type="button" onClick={onNewsListNavigate}>
                목록으로
              </button>
            </div>
          </article>
        </div>
      </main>
      <Footer onNewsNavigate={onNewsNavigate} />
    </>
  );
};
