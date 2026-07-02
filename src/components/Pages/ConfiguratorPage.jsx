import React, { Suspense, lazy } from 'react';
import LoadingScreen from '../LoadingScreen/LoadingScreen.jsx';

const ConfiguratorLayout = lazy(() => import('../Configurator/ConfiguratorLayout.jsx'));

function ConfiguratorPage() {
  return (
    <Suspense fallback={<LoadingScreen compact />}>
      <ConfiguratorLayout />
    </Suspense>
  );
}

export default ConfiguratorPage;
