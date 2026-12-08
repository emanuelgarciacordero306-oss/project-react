import React from 'react';
import { TransportForm } from '../components/TransportForm';
import { TransportList } from '../components/TransportList';
import { TransportItem } from '../types/app';

interface RoutesRegistryPageProps {
  transports: TransportItem[];
  onAddTransport: (item: TransportItem) => void;
  onDeleteTransport: (id: string) => void;
}

export const RoutesRegistryPage: React.FC<RoutesRegistryPageProps> = ({
  transports,
  onAddTransport,
  onDeleteTransport,
}) => {
  return (
    <div>
      <TransportForm onAddTransport={onAddTransport} />
      <TransportList
        items={transports}
        onDeleteTransport={onDeleteTransport}
      />
    </div>
  );
};