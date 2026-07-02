import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import LoadingScreen from './components/LoadingScreen/LoadingScreen.jsx';
import GlobalStyles from './components/Utilities/GlobalStyles.jsx';
import PageTransition from './components/Animations/PageTransition.jsx';
import useAudioManager from './components/Hooks/useAudioManager.jsx';

const HomePage = lazy(() => import('./components/Pages/HomePage.jsx'));
const ConfiguratorPage = lazy(() => import('./components/Pages/ConfiguratorPage.jsx'));

function App() {
  const [bootReady, setBootReady] = useState(false);
  const location = useLocation();

  useAudioManager();

  useEffect(() => {
    const timer = window.setTimeout(() => setBootReady(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <GlobalStyles />
      {!bootReady ? (
        <LoadingScreen />
      ) : (
        <div className="app-shell aurora-grid">
          <Navbar />
          <AnimatePresence mode="wait">
            <Suspense fallback={<LoadingScreen compact />}>
              <Routes location={location} key={location.pathname}>
                <Route
                  path="/"
                  element={
                    <PageTransition>
                      <HomePage />
                    </PageTransition>
                  }
                />
                <Route
                  path="/configurator"
                  element={
                    <PageTransition>
                      <ConfiguratorPage />
                    </PageTransition>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </AnimatePresence>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
