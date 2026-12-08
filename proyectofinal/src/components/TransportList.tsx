import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { TransportItem } from '../types/app';

interface TransportListProps {
  items: TransportItem[];
  onDeleteTransport: (id: string) => void;
}

export const TransportList: React.FC<TransportListProps> = ({
  items,
  onDeleteTransport,
}) => {
  const { language } = useConfig();

  return (
    <section className="transport-list-section">
      <h2>
        {language === 'es'
          ? `Rutas y Servicios Registrados (${items.length})`
          : `Registered Routes & Services (${items.length})`}
      </h2>

      {items.length === 0 ? (
        <p className="card">
          {language === 'es'
            ? 'No hay registros aún. Agrega uno usando el formulario.'
            : 'No records yet. Add one using the form.'}
        </p>
      ) : (
        <div className="transport-list-grid">
          {items.map((item) => (
            <article key={item.id} className="transport-item card">
              <img
                src={item.imageUrl}
                alt={item.routeName}
                className="transport-item-img"
              />
              <div className="transport-item-body">
                <h3>{item.routeName}</h3>
                <p>
                  <strong>
                    {language === 'es' ? 'Vehículo:' : 'Vehicle:'}
                  </strong>{' '}
                  {item.vehicleType}
                </p>
                <p>
                  <strong>
                    {language === 'es' ? 'Horario:' : 'Schedule:'}
                  </strong>{' '}
                  {item.schedule} |{' '}
                  <strong>{language === 'es' ? 'Tarifa:' : 'Fare:'}</strong>{' '}
                  {item.price}
                </p>
                <p className="item-desc">{item.description}</p>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => onDeleteTransport(item.id)}
                >
                  {language === 'es' ? 'Eliminar' : 'Remove'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};