import React from 'react';
import {
  BusinessKvSection,
  type BusinessKvNavigationProps,
} from './BusinessKvSection';

export const SustainabilityKvSection: React.FC<BusinessKvNavigationProps> = (props) => (
  <BusinessKvSection
    {...props}
    title="폐기물은 줄이고, 가치는 더합니다."
    description="버려지는 자원의 새로운 가능성을 발견하고 지속가능한 자원순환 비즈니스를 구축합니다."
    ariaLabel="지속가능경영"
  />
);
