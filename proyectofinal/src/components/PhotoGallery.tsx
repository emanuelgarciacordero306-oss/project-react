import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { GalleryPhoto } from '../types/app';
import { PhotoCard } from './PhotoCard';

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos }) => {
  const { language } = useConfig();

  return (
    <section className="gallery-section">
      <h2>
        {language === 'es'
          ? 'Galería de Unidades y Características'
          : 'Fleet Gallery & Features'}
      </h2>
      <div className="gallery-grid">
        {photos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} />
        ))}
      </div>
    </section>
  );
};