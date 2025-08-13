import React from 'react';
import { useWeather } from '../context/WeatherContext';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const HistoryContainer = styled.div`
  background: var(--bg-card);
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: var(--shadow);
  border: 1px solid var(--border-color);
  max-width: 400px;
  margin: 0 auto;
`;

const Title = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const HistoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const HistoryItem = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  width: 100%;

  &:hover {
    background: var(--accent-primary);
    color: white;
    transform: translateX(5px);
  }

  &:active {
    transform: translateX(5px) scale(0.98);
  }
`;

const CityIcon = styled.span`
  font-size: 1.25rem;
`;

const CityName = styled.span`
  font-weight: 500;
  flex: 1;
`;

const EmptyState = styled.div`
  text-align: center;
  color: var(--text-secondary);
  padding: 2rem 1rem;
  font-style: italic;
`;

const SearchHistory = () => {
  const { searchHistory, getWeatherData } = useWeather();

  const handleHistoryClick = (city) => {
    getWeatherData(city);
  };

  if (searchHistory.length === 0) {
    return (
      <HistoryContainer>
        <Title>
          <span>📚</span>
          Recent Searches
        </Title>
        <EmptyState>
          No recent searches yet. Start by searching for a city!
        </EmptyState>
      </HistoryContainer>
    );
  }

  return (
    <HistoryContainer>
      <Title>
        <span>📚</span>
        Recent Searches
      </Title>
      <HistoryList>
        <AnimatePresence>
          {searchHistory.map((city, index) => (
            <HistoryItem
              key={`${city}-${index}`}
              onClick={() => handleHistoryClick(city)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <CityIcon>🏙️</CityIcon>
              <CityName>{city}</CityName>
            </HistoryItem>
          ))}
        </AnimatePresence>
      </HistoryList>
    </HistoryContainer>
  );
};

export default SearchHistory;
