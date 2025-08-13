import React from 'react';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import OutfitRecommendation from './components/OutfitRecommendation';
import SearchHistory from './components/SearchHistory';
import ErrorDisplay from './components/ErrorDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import APIKeyInfo from './components/APIKeyInfo';
import styled from 'styled-components';
import { AnimatePresence } from 'framer-motion';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: var(--bg-primary);
  transition: background-color 0.3s ease;
`;

const MainContent = styled.main`
  padding: 2rem 0;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr 1fr;
  }
`;

const SearchSection = styled.section`
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  
  @media (max-width: 768px) {
    padding: 0 0.5rem;
  }
`;

const APIInfoContainer = styled.div`
  position: absolute;
  top: 0;
  right: 1rem;
  z-index: 10;
`;

const WeatherSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const SidebarSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const WelcomeMessage = styled.div`
  text-align: center;
  color: var(--text-secondary);
  padding: 3rem 1rem;
  max-width: 600px;
  margin: 0 auto;
`;

const WelcomeTitle = styled.h2`
  font-size: 2rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
`;

const WelcomeText = styled.p`
  font-size: 1.125rem;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const AppContent = () => {
  const { currentWeather, loading, error, apiKeyInstructions } = useWeather();

  const handleRetry = () => {
    // This would typically retry the last search
    // For now, we'll just clear the error
    window.location.reload();
  };

  return (
    <AppContainer>
      <Header />
      <MainContent>
        <SearchSection>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <SearchBar />
          </div>
          
          <AnimatePresence mode="wait">
            {error && (
              <ErrorDisplay 
                key="error" 
                error={error} 
                onRetry={handleRetry}
              />
            )}
          </AnimatePresence>
          
          <APIInfoContainer>
            <APIKeyInfo instructions={apiKeyInstructions} />
          </APIInfoContainer>
        </SearchSection>

        {!currentWeather && !loading && !error && (
          <WelcomeMessage>
            <WelcomeTitle>Welcome to Weather Outfit Recommender</WelcomeTitle>
            <WelcomeText>
              Enter a city name above to get current weather information and personalized outfit recommendations based on the conditions.
            </WelcomeText>
            <div style={{ fontSize: '3rem', marginTop: '2rem' }}>🌤️</div>
          </WelcomeMessage>
        )}

        <AnimatePresence mode="wait">
          {loading && <LoadingSpinner key="loading" />}
        </AnimatePresence>

        {currentWeather && !loading && (
          <ContentGrid>
            <WeatherSection>
              <WeatherCard weather={currentWeather} />
            </WeatherSection>
            
            <WeatherSection>
              <OutfitRecommendation weather={currentWeather} />
            </WeatherSection>
            
            <SidebarSection>
              <SearchHistory />
            </SidebarSection>
          </ContentGrid>
        )}
      </MainContent>
    </AppContainer>
  );
};

const App = () => {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  );
};

export default App;
