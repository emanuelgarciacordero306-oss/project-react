import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { GalleryPhoto } from '../types/app';

interface PhotoCardProps {
  photo: GalleryPhoto;
}

export const PhotoCard: React.FC<PhotoCardProps> = ({ photo }) => {
  const { language } = useConfig();

  return (
    <article className="photo-card card">
      <img
        src={photo.imageUrl}
        alt={language === 'es' ? photo.titleEs : photo.titleEn}
        className="photo-img"
      />
      <div className="photo-body">
        <h3>{language === 'es' ? photo.titleEs : photo.titleEn}</h3>
        <p className="photo-specs">
          {language === 'es' ? photo.specsEs : photo.specsEn}
        </p>
      </div>
    </article>
  );
};