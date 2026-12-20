import React, { useCallback, useEffect, useRef, useState } from 'react';
import process1 from '../assets/images/process1.jpg';
import process2 from '../assets/images/process2.jpg';
import process3 from '../assets/images/process3.jpg';
import process4 from '../assets/images/process4.jpg';
import process5 from '../assets/images/process5.jpg';
import './BusinessProcessSection.css';

const PROCESSES = [
  {
    title: '수거 및 선별',
    description: '물류사·정비소 파트너십을 통해 폐자재를 수거하고 오염도와 두께별 등급을 분류합니다.',
    image: process1,
  },
  {
    title: '해체 및 고압 세척',
    description: '금속 부자재 분리 후 친환경 고압 스팀 세척과 살균·건조 공정을 진행합니다.',
    image: process2,
  },
  {
    title: '원단 패턴 재단',
    description: '원단 고유의 스크래치와 색감 배치를 살린 1:1 수작업 무작위 패턴을 재단합니다.',
    image: process3,
  },
  {
    title: '하이브리드 봉제',
    description: '방수천·시트·안전벨트 등 이종 산업 소재를 고강도 특수 원사로 결합 봉제합니다.',
    image: process4,
  },
  {
    title: '전수 검수 및 출고',
    description: '생활 방수 및 스트랩 인장 하중 테스트 통과 후 고유 시리얼 넘버를 부여합니다.',
    image: process5,
  },
];

export const BusinessProcessSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const activateProcessRef = useRef<(index: number) => void>(() => undefined);
  const [activeProcessIndex, setActiveProcessIndex] = useState(-1);
  const [visibleImageIndex, setVisibleImageIndex] = useState(-1);
  const [showActiveDescription, setShowActiveDescription] = useState(false);

  const activateProcess = useCallback((index: number, immediate = false) => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    setActiveProcessIndex(index);
    setShowActiveDescription(false);

    const showProcessDetails = () => {
      setShowActiveDescription(true);
      setVisibleImageIndex(index);
      timeoutRef.current = window.setTimeout(
        () => activateProcessRef.current((index + 1) % PROCESSES.length),
        3000,
      );
    };

    if (immediate) {
      showProcessDetails();
      return;
    }

    timeoutRef.current = window.setTimeout(showProcessDetails, 700);
  }, []);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    activateProcessRef.current = (index) => activateProcess(index);
    let hasStarted = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStarted) return;
        hasStarted = true;
        observer.disconnect();
        activateProcess(0);
      },
      { threshold: 0.15 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [activateProcess]);

  return (
    <section
      ref={ref}
      id="business-process-section"
      className="business-process-section"
      aria-labelledby="business-process-title"
    >
      <div className="business-process-inner">
        <h2 id="business-process-title">지속 가능한 내구성을 완성하는 5단계 제작 공정</h2>
        <div className="business-process-content">
          <ol className="business-process-list">
            {PROCESSES.map((process, index) => (
              <li
                className={[
                  'business-process-item',
                  activeProcessIndex >= 0 ? 'is-visible' : '',
                  activeProcessIndex === index ? 'is-active' : '',
                ].filter(Boolean).join(' ')}
                key={process.title}
                onMouseEnter={() => {
                  if (activeProcessIndex !== index) activateProcess(index, true);
                }}
                onFocus={() => {
                  if (activeProcessIndex !== index) activateProcess(index, true);
                }}
              >
                <div className="business-process-step">
                  <span className="business-process-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="business-process-copy">
                    <h3>{process.title}</h3>
                    <p
                      className={
                        activeProcessIndex === index && showActiveDescription
                          ? 'is-visible'
                          : ''
                      }
                      aria-hidden={activeProcessIndex !== index || !showActiveDescription}
                    >
                      {process.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="business-process-visual" aria-live="polite">
            {PROCESSES.map((process, index) => (
              <img
                className={visibleImageIndex === index ? 'is-current' : ''}
                key={process.image}
                src={process.image}
                alt={`${String(index + 1).padStart(2, '0')} ${process.title} 공정`}
                aria-hidden={visibleImageIndex !== index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
