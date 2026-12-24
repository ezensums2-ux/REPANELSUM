import React from 'react';
import orangeArrow from '../assets/images/icon/Orange arrow.svg';
import arrowIcon from '../assets/images/icon/arrow.svg';
import { PROJECT_CASES } from './projectCaseData';
import './ProjectArchiveSection.css';

interface ProjectArchiveSectionProps {
  onCaseNavigate: (caseId: string) => void;
}

export const ProjectArchiveSection: React.FC<ProjectArchiveSectionProps> = ({
  onCaseNavigate,
}) => {
  const renderCases = (isDuplicate: boolean) => (
    <div
      className="project-cases-group"
      aria-hidden={isDuplicate || undefined}
    >
      {PROJECT_CASES.map((projectCase) => (
        <button
          type="button"
          className="project-case-slide"
          key={`${isDuplicate ? 'duplicate-' : ''}${projectCase.id}`}
          onClick={() => onCaseNavigate(projectCase.id)}
          tabIndex={isDuplicate ? -1 : undefined}
        >
          <span className="project-case-images" aria-hidden="true">
            {projectCase.images.length === 2 ? (
              <span className="project-case-image-pair">
                <img src={projectCase.images[0].src} alt="" />
                <img
                  className="project-case-arrow"
                  src={orangeArrow}
                  alt=""
                />
                <img src={projectCase.images[1].src} alt="" />
              </span>
            ) : (
              <img
                className="project-case-single-image"
                src={projectCase.images[0].src}
                alt=""
              />
            )}
          </span>
          <span className="project-case-copy">
            <span className="project-case-category">{projectCase.category}</span>
            <span className="project-case-heading">
              <span className="project-case-brand">{projectCase.brand}</span>
              <span className="project-case-title">{projectCase.title}</span>
            </span>
            <span className="project-case-description">
              {projectCase.description}
            </span>
            {'impact' in projectCase && (
              <span className="project-case-impact">{projectCase.impact}</span>
            )}
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <section
      id="project-archive"
      className="project-archive-section"
      aria-labelledby="project-archive-title"
    >
      <h2 id="project-archive-title">
        기업의 산업 폐자원이 새로운 브랜드 자산으로 거듭난 기록
      </h2>
      <div className="project-cases-viewport">
        <div className="project-cases-track">
          {renderCases(false)}
          {renderCases(true)}
        </div>
      </div>
    </section>
  );
};

interface ProjectCaseDetailSectionProps {
  caseId: string;
  onBackToProject: () => void;
}

export const ProjectCaseDetailSection: React.FC<ProjectCaseDetailSectionProps> = ({
  caseId,
  onBackToProject,
}) => {
  const projectCase = PROJECT_CASES.find(({ id }) => id === caseId);

  if (!projectCase) {
    return (
      <main className="project-case-detail">
        <p>요청하신 프로젝트 사례를 찾을 수 없습니다.</p>
        <button type="button" onClick={onBackToProject}>
          사례 목록으로 돌아가기
        </button>
      </main>
    );
  }

  const isLogisticsCase = 'facts' in projectCase;

  return (
    <main
      className={`project-case-detail ${
        isLogisticsCase ? 'project-case-detail--logistics' : ''
      }`}
    >
      <button
        type="button"
        className="project-case-back"
        onClick={onBackToProject}
      >
        <img src={arrowIcon} alt="" aria-hidden="true" />
        <span>목록으로 돌아가기</span>
      </button>
      <article
        className={`project-case-detail-content ${
          isLogisticsCase ? 'project-case-detail-content--logistics' : ''
        }`}
      >
        {isLogisticsCase ? (
          <>
            <p className="project-case-number">{projectCase.caseCode}</p>
            <h1 className="project-case-logistics-title">
              <span>{projectCase.brand}</span>
              <span>{projectCase.title}</span>
            </h1>
            <p className="project-case-logistics-category">
              [{projectCase.category}]
            </p>
            <dl className="project-case-facts">
              {projectCase.facts.map(({ label, value }) => (
                <div className="project-case-fact" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <section
              className="project-case-background"
              aria-labelledby="project-case-background-title"
            >
              <img
                className="project-case-background-image"
                src={projectCase.backgroundImage.src}
                alt={projectCase.backgroundImage.alt}
              />
              <div className="project-case-background-copy">
                <p className="project-case-number">01 / BACKGROUND</p>
                <div className="project-case-background-text">
                  <h2 id="project-case-background-title">
                    달리던 길을 함께 멘다는 자부심,
                    <br />
                    버려지는 자재에 담다
                  </h2>
                  <p>
                    매년 노후화로 교체·소각되는 대형 화물 트럭의 방수천을 단순
                    폐기하지 않고, 신규 입사자 및 현장 임직원들에게 기업의 순환
                    가치와 자부심을 전달하는 친환경 웰컴키트로 전환하고자 했습니다.
                  </p>
                </div>
              </div>
              <hr className="project-case-background-divider" />
              <ol className="project-case-process">
                {projectCase.processSteps.map((step) => (
                  <li className="project-case-process-step" key={step.caption}>
                    <img src={step.image} alt={step.alt} />
                    <p>{step.caption}</p>
                  </li>
                ))}
              </ol>
            </section>
          </>
        ) : (
          <>
            <div className="project-case-detail-images">
              {projectCase.images.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} />
              ))}
            </div>
            <div className="project-case-detail-copy">
              <p className="project-case-category">{projectCase.category}</p>
              <h1>
                {projectCase.brand}
                <br />
                {projectCase.title}
              </h1>
              <p className="project-case-description">{projectCase.description}</p>
            </div>
          </>
        )}
      </article>
    </main>
  );
};
