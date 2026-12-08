import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { TransportItem } from '../types/app';

interface TransportFormProps {
  onAddTransport: (item: TransportItem) => void;
}

const sampleImages = [
  {
    labelEs: 'Autobús interprovincial',
    labelEn: 'Interprovincial bus',
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
  },
  {
    labelEs: 'Miniván ejecutiva',
    labelEn: 'Executive minivan',
    url: 'https://images.unsplash.com/photo-1570125909232-eb263c1880e7?auto=format&fit=crop&w=800&q=80',
  },
  {
    labelEs: 'Camión de carga',
    labelEn: 'Cargo truck',
    url: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
  },
];

export const TransportForm: React.FC<TransportFormProps> = ({
  onAddTransport,
}) => {
  const { language } = useConfig();

  const [routeName, setRouteName] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [schedule, setSchedule] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(sampleImages[0].url);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!routeName.trim() || !vehicleType.trim()) return;

    const newItem: TransportItem = {
      id: Date.now().toString(),
      routeName: routeName.trim(),
      vehicleType: vehicleType.trim(),
      schedule: schedule.trim() || '08:00',
      price: price.trim() || '25',
      description:
        description.trim() ||
        (language === 'es'
          ? 'Servicio regular de transporte.'
          : 'Regular transport service.'),
      imageUrl: imageUrl.trim() || sampleImages[0].url,
    };

    onAddTransport(newItem);
    setRouteName('');
    setVehicleType('');
    setSchedule('');
    setPrice('');
    setDescription('');
  };

  return (
    <form className="transport-form card" onSubmit={handleSubmit}>
      <h2>
        {language === 'es'
          ? 'Registrar Servicio o Ruta'
          : 'Register Transport Service or Route'}
      </h2>

      <div className="form-grid">
        <label>
          {language === 'es' ? 'Ruta (Origen - Destino):' : 'Route (Origin - Destination):'}
          <input
            type="text"
            required
            placeholder={
              language === 'es'
                ? 'Ej. Potosí - Sucre'
                : 'e.g. Potosi - Sucre'
            }
            value={routeName}
            onChange={(e) => setRouteName(e.target.value)}
          />
        </label>

        <label>
          {language === 'es' ? 'Tipo de vehículo:' : 'Vehicle type:'}
          <input
            type="text"
            required
            placeholder={
              language === 'es' ? 'Ej. Bus semicama' : 'e.g. Semi-sleeper bus'
            }
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
          />
        </label>

        <label>
          {language === 'es' ? 'Horario:' : 'Schedule:'}
          <input
            type="text"
            placeholder="07:30 / 19:00"
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
          />
        </label>

        <label>
          {language === 'es' ? 'Tarifa:' : 'Fare:'}
          <input
            type="text"
            placeholder="Bs. 35 / $10"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
      </div>

      <label className="full-width">
        {language === 'es' ? 'Imagen predefinida:' : 'Preset image:'}
        <select
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        >
          {sampleImages.map((img) => (
            <option key={img.url} value={img.url}>
              {language === 'es' ? img.labelEs : img.labelEn}
            </option>
          ))}
        </select>
      </label>

      <label className="full-width">
        {language === 'es' ? 'URL de imagen (opcional):' : 'Image URL (optional):'}
        <input
          type="url"
          placeholder="https://..."
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
      </label>

      <label className="full-width">
        {language === 'es' ? 'Descripción:' : 'Description:'}
        <textarea
          rows={2}
          placeholder={
            language === 'es'
              ? 'Detalles del servicio, paradas o equipaje...'
              : 'Service details, stops, or luggage...'
          }
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <button type="submit">
        {language === 'es' ? 'Agregar a la lista' : 'Add to list'}
      </button>
    </form>
  );
};