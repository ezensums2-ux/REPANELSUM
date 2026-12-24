import React from 'react';
import projectKv from '../assets/images/PROJECT.jpg';
import {
  BusinessKvSection,
  type BusinessKvNavigationProps,
} from './BusinessKvSection';

export const ProjectKvSection: React.FC<BusinessKvNavigationProps> = (props) => (
  <BusinessKvSection
    {...props}
    title="산업의 자원을 순환시키는"
    description="REPANELSUM 업사이클링 아카이브"
    ariaLabel="프로젝트"
    backgroundImage={projectKv}
  />
);
