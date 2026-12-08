import React from 'react';
import { SpecialInfoSection } from '../components/SpecialInfoSection';
import { LocationMap } from '../components/LocationMap';

export const AboutLocationPage: React.FC = () => {
  return (
    <div>
      <SpecialInfoSection />
      <LocationMap />
    </div>
  );
};