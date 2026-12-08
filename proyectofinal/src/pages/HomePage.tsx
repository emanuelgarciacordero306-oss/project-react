import React from 'react';
import { Banner } from '../components/Banner';
import { SpecialInfoSection } from '../components/SpecialInfoSection';
import { PhotoGallery } from '../components/PhotoGallery';
import { ApiTransportSection } from '../components/ApiTransportSection';
import { galleryPhotos } from '../data/fleetData';
import { PageId } from '../types/app';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div>
      <Banner onNavigate={onNavigate} />
      <SpecialInfoSection />
      <PhotoGallery photos={galleryPhotos} />
      <div style={{ marginTop: '1.25rem' }}>
        <ApiTransportSection />
      </div>
    </div>
  );
};