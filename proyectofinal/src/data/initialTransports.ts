import { TransportItem } from '../types/app';

export const initialTransports: TransportItem[] = [
  {
    id: 'rt-1',
    routeName: 'Potosí - Sucre',
    vehicleType: 'Miniván Ejecutiva',
    schedule: '07:00 / 14:00',
    price: 'Bs. 30',
    description: 'Salida directa con equipaje de mano incluido.',
    imageUrl:
      'https://images.unsplash.com/photo-1570125909232-eb263c1880e7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'rt-2',
    routeName: 'Potosí - Oruro',
    vehicleType: 'Autobús Semicama',
    schedule: '21:30',
    price: 'Bs. 45',
    description: 'Servicio nocturno con calefacción y parada programada.',
    imageUrl:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
  },
];