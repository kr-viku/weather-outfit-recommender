import React, { useState, useEffect, useRef } from 'react';
import { useWeather } from '../context/WeatherContext';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const SearchContainer = styled.div`
  position: relative;
  max-width: 500px;
  margin: 0 auto;
  width: 100%;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 1.5rem;
  border: 2px solid var(--border-color);
  border-radius: 1rem;
  font-size: 1rem;
  background-color: var(--bg-card);
  color: var(--text-primary);
  transition: all 0.3s ease;
  outline: none;

  &:focus {
    border-color: var(--accent-primary);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  &::placeholder {
    color: var(--text-secondary);
  }
`;

const SearchButton = styled.button`
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  background: var(--accent-primary);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: var(--accent-secondary);
    transform: translateY(-50%) scale(1.05);
  }

  &:disabled {
    background: var(--text-secondary);
    cursor: not-allowed;
    transform: translateY(-50%) scale(1);
  }
`;

const SuggestionsContainer = styled(motion.div)`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  max-height: 200px;
  overflow-y: auto;
`;

const SuggestionItem = styled.div`
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid var(--border-color);

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: var(--bg-secondary);
  }
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s ease-in-out infinite;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const SearchBar = () => {
  const [inputValue, setInputValue] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');
  const [isSuggestionSelected, setIsSuggestionSelected] = useState(false);
  const { 
    getWeatherData, 
    getCitySuggestions, 
    clearSuggestions, 
    suggestions, 
    loading 
  } = useWeather();
  
  const inputRef = useRef(null);

  // Debounce input value
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue]);

  // Get suggestions when debounced value changes
  useEffect(() => {
    if (debouncedValue && !isSuggestionSelected) {
      getCitySuggestions(debouncedValue);
    } else if (!debouncedValue) {
      clearSuggestions();
    }
  }, [debouncedValue, getCitySuggestions, clearSuggestions, isSuggestionSelected]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setIsSuggestionSelected(true);
      getWeatherData(inputValue.trim());
      setInputValue('');
      setDebouncedValue(''); // Reset debounced value
      clearSuggestions();
      
      // Reset the flag after a short delay
      setTimeout(() => {
        setIsSuggestionSelected(false);
      }, 500);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue('');
    setDebouncedValue('');
    setIsSuggestionSelected(true);
    clearSuggestions();
    getWeatherData(suggestion);
    
    // Reset the flag after a short delay
    setTimeout(() => {
      setIsSuggestionSelected(false);
    }, 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      clearSuggestions();
      inputRef.current?.blur();
    }
  };

  return (
    <SearchContainer>
      <form onSubmit={handleSubmit}>
        <SearchInput
          ref={inputRef}
          type="text"
          placeholder="Enter city name..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (inputValue.trim()) {
              getCitySuggestions(inputValue);
            }
          }}
        />
        <SearchButton type="submit" disabled={loading || !inputValue.trim()}>
          {loading ? <LoadingSpinner /> : 'Search'}
        </SearchButton>
      </form>

      <AnimatePresence>
        {suggestions.length > 0 && (
          <SuggestionsContainer
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {suggestions.map((suggestion, index) => (
              <SuggestionItem
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </SuggestionItem>
            ))}
          </SuggestionsContainer>
        )}
      </AnimatePresence>
    </SearchContainer>
  );
};

export default SearchBar;
