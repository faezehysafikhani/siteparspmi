import React from 'react';
import { SupportInstallationView } from './SupportInstallationView';
import { SectionId } from '../types';

interface SupportViewProps {
  onNavigate?: (section: SectionId) => void;
  onRequestConsultation?: () => void;
}

export const SupportView: React.FC<SupportViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  return (
    <SupportInstallationView
      onNavigate={onNavigate}
      onRequestConsultation={onRequestConsultation}
    />
  );
};
