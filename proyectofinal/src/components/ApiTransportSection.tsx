import React, { useEffect, useState } from 'react';
import { useConfig } from '../context/ConfigContext';

interface WeatherApiResponse {
  current_weather?: {
    temperature: number;
    windspeed: number;
    weathercode: number;
  };
}

export const ApiTransportSection: React.FC = () => {
  const { language } = useConfig();
  const [temperature, setTemperature] = useState<number | null>(null);
  const [windspeed, setWindspeed] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRouteWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const url =
        'https://api.open-meteo.com/v1/forecast?latitude=-19.5836&longitude=-65.7531&current_weather=true';
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }
      const data: WeatherApiResponse = await response.json();
      setTemperature(data.current_weather?.temperature ?? null);
      setWindspeed(data.current_weather?.windspeed ?? null);
    } catch {
      setError(
        language === 'es'
          ? 'No se pudo cargar la información de la API externa.'
          : 'Could not load data from the external API.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRouteWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="api-section card">
      <div className="api-header">
        <h2>
          {language === 'es'
            ? 'Información en Tiempo Real desde API (Clima en Ruta)'
            : 'Live Data from API (Route Weather)'}
        </h2>
        <button type="button" onClick={fetchRouteWeather}>
          {language === 'es' ? 'Actualizar API' : 'Refresh API'}
        </button>
      </div>

      {loading && (
        <p>
          {language === 'es'
            ? 'Consultando API externa...'
            : 'Fetching external API...'}
        </p>
      )}

      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <div className="api-data-box">
          <p>
            <strong>
              {language === 'es' ? 'Punto de control:' : 'Checkpoint:'}
            </strong>{' '}
            Potosí (-19.58, -65.75)
          </p>
          <p>
            <strong>
              {language === 'es' ? 'Temperatura actual:' : 'Current temperature:'}
            </strong>{' '}
            {temperature !== null ? `${temperature} °C` : 'N/A'}
          </p>
          <p>
            <strong>
              {language === 'es' ? 'Velocidad del viento:' : 'Wind speed:'}
            </strong>{' '}
            {windspeed !== null ? `${windspeed} km/h` : 'N/A'}
          </p>
          <p className="api-source">
            {language === 'es'
              ? 'Fuente: API pública Open-Meteo'
              : 'Source: Open-Meteo public API'}
          </p>
        </div>
      )}
    </section>
  );
};