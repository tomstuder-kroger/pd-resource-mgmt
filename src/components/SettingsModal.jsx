import React from 'react';
import { MxModal, MxModalBody, KdsTabs } from 'react-mx-web-components';
import SettingsCapacityTab from './SettingsCapacityTab';
import SettingsRatesTab from './SettingsRatesTab';
import SettingsTeamsTab from './SettingsTeamsTab';
import SettingsPortfoliosTab from './SettingsPortfoliosTab';
import SettingsImportExportTab from './SettingsImportExportTab';

function SettingsModal({ isOpen, onClose }) {
  return (
    <MxModal
      isOpened={isOpen}
      headercontent="Settings"
      footerSecondaryButtonText="Close"
      closeOnSecondaryButton
      onSecondaryClick={onClose}
      onModalClose={onClose}
      size="xl"
    >
      <MxModalBody>
        <KdsTabs isDraggable={false}>
          <div slot="tab">Capacity</div>
          <div slot="content" style={{ marginTop: '1.5rem' }}>
            <SettingsCapacityTab />
          </div>

          <div slot="tab">Rates</div>
          <div slot="content" style={{ marginTop: '1.5rem' }}>
            <SettingsRatesTab />
          </div>

          <div slot="tab">Product Domains</div>
          <div slot="content" style={{ marginTop: '1.5rem' }}>
            <SettingsTeamsTab />
          </div>

          <div slot="tab">Portfolios</div>
          <div slot="content" style={{ marginTop: '1.5rem' }}>
            <SettingsPortfoliosTab />
          </div>

          <div slot="tab">Import/Export</div>
          <div slot="content" style={{ marginTop: '1.5rem' }}>
            <SettingsImportExportTab />
          </div>
        </KdsTabs>
      </MxModalBody>
    </MxModal>
  );
}

export default SettingsModal;
