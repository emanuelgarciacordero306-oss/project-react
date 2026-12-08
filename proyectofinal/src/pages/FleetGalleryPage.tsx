import React from 'react';
import { PhotoGallery } from '../components/PhotoGallery';
import { galleryPhotos } from '../data/fleetData';

export const FleetGalleryPage: React.FC = () => {
  return <PhotoGallery photos={galleryPhotos} />;
};