import case1Image from '../assets/images/case1.jpg';
import case2Image from '../assets/images/case2.jpg';
import case3Image from '../assets/images/case3.jpg';
import case4Image from '../assets/images/case4.jpg';
import case1BackgroundImage from '../assets/images/case1-1.jpg';
import case1StepImage1 from '../assets/images/case1-2.jpg';
import case1StepImage2 from '../assets/images/case1-3.jpg';
import case1StepImage3 from '../assets/images/case1-4.jpg';

export const PROJECT_CASES = [
  {
    id: 'logistics',
    caseCode: 'CASE 01 / LOGISTICS & MOBILITY',
    category: '폐트럭 윙바디 방수천 · 폐안전벨트',
    brand: '국내 물류 파트너사 A사 —',
    title: '운송 트럭 폐방수천 임직원 웰컴키트',
    description:
      '전국 노선을 주행한 물류 트럭의 폐방수천을 수거·정밀 세척하여 고유의 에이징 흔적을 담은 1:1 맞춤형 임직원 키트 및 메신저백 제작.',
    impact: '폐자재 840kg 재자원화 · 탄소 배출 1,420kg 저감',
    facts: [
      { label: '업종', value: '종합 물류 · 화물 운송' },
      { label: '수거 소재', value: '11톤 윙바디 폐방수천, 폐안전벨트' },
      { label: '제작 품목', value: '임직원 메신저백 & 웰컴키트 패키지' },
      { label: '제작 수량', value: '1,200 PCS' },
      {
        label: '제작 기간',
        value: '8주 (수거·세척 2주 | 샘플링 2주 | 양산 4주)',
      },
    ],
    backgroundImage: {
      src: case1BackgroundImage,
      alt: '화물 트럭에서 분리한 방수천 소재',
    },
    processSteps: [
      {
        image: case1StepImage1,
        alt: '11톤 트럭 방수천 수거 및 세척',
        caption: '01. 수거 및 세척 (11톤 트럭 방수천)',
      },
      {
        image: case1StepImage2,
        alt: '폐방수천을 1:1 맞춤 재단하고 봉제하는 과정',
        caption: '02. 1:1 무작위 재단 및 정밀 봉제',
      },
      {
        image: case1StepImage3,
        alt: '업사이클링 제품에 고유 시리얼 넘버를 라벨링하는 과정',
        caption: '03. 고유 시리얼 넘버 라벨링',
      },
    ],
    images: [
      { src: case1Image, alt: '폐방수천 업사이클링 사례 이미지 1' },
      { src: case2Image, alt: '폐방수천 업사이클링 사례 이미지 2' },
    ],
  },
  {
    id: 'seat',
    category: '자동차 시트 자투리 원단',
    brand: '완성차 브랜드 B사 —',
    title: 'VIP 오너스 파우치 & 키케이스',
    description:
      '생산 과정에서 발생한 자투리 시트 가죽을 활용한 고품격 VIP 기프트 라인업.',
    images: [{ src: case3Image, alt: '자동차 시트 자투리 원단 파우치와 키케이스' }],
  },
  {
    id: 'capsule',
    category: '산업 방수천 × 데드스톡',
    brand: 'REPANELSUM × STUDIO Y —',
    title: '우먼즈 캡슐 컬렉션',
    description:
      '산업용 방수천과 패션 데드스톡 소재를 결합한 한정판 업사이클링 캡슐 컬렉션.',
    images: [{ src: case4Image, alt: 'REPANELSUM과 STUDIO Y의 우먼즈 캡슐 컬렉션' }],
  },
] as const;
