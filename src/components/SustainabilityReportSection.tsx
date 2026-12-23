import React from 'react';
import downloadIcon from '../assets/images/icon/Down.svg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import './SustainabilityReportSection.css';

export const SustainabilityReportSection: React.FC = () => (
  <section
    className="sustainability-report-section"
    aria-label="ESG 임팩트 리포트 및 B2B 프로젝트 문의"
  >
    <div className="sustainability-report-inner">
      <div className="sustainability-report-copy">
        <h2>2026 REPANELSUM ESG IMPACT REPORT (PDF)</h2>
        <p>연간 활동 내역 및 상세 탄소 저감 산출 데이터 수록</p>
      </div>
      <div className="sustainability-report-actions">
        <button
          type="button"
          className="sustainability-report-button sustainability-report-button-primary"
          onClick={() => window.alert('준비중')}
        >
          <span>임팩트 리포트 다운로드 (PDF)</span>
          <img src={downloadIcon} alt="" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="sustainability-report-button sustainability-report-button-secondary"
          disabled
        >
          <span>B2B 순환 프로젝트 문의</span>
          <img src={arrowIcon} alt="" aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
);
