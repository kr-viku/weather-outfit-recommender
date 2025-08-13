import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { getWeatherData, getCitySuggestions, getAPIKeyInstructions } from '../services/weatherAPI';

// Initial state
const initialState = {
  currentWeather: null,
  searchHistory: [],
  loading: false,
  error: null,
  theme: 'light',
  suggestions: []
};

// Action types
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_WEATHER: 'SET_WEATHER',
  SET_ERROR: 'SET_ERROR',
  ADD_TO_HISTORY: 'ADD_TO_HISTORY',
  TOGGLE_THEME: 'TOGGLE_THEME',
  SET_SUGGESTIONS: 'SET_SUGGESTIONS',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Reducer function
const weatherReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    case ACTIONS.SET_WEATHER:
      return { ...state, currentWeather: action.payload, error: null, loading: false };
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    case ACTIONS.ADD_TO_HISTORY:
      const newHistory = [action.payload, ...state.searchHistory.filter(item => item !== action.payload)].slice(0, 5);
      return { ...state, searchHistory: newHistory };
    case ACTIONS.TOGGLE_THEME:
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case ACTIONS.SET_SUGGESTIONS:
      return { ...state, suggestions: action.payload };
    case ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
};

// Create context
const WeatherContext = createContext();

// Provider component
export const WeatherProvider = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      dispatch({ type: ACTIONS.TOGGLE_THEME });
    }
  }, []);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  // API function to get weather data
  const fetchWeatherData = useCallback(async (city) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    dispatch({ type: ACTIONS.CLEAR_ERROR });

    try {
      const weatherData = await getWeatherData(city);
      dispatch({ type: ACTIONS.SET_WEATHER, payload: weatherData });
      dispatch({ type: ACTIONS.ADD_TO_HISTORY, payload: city });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    }
  }, []);

  // Get city suggestions based on input
  const fetchCitySuggestions = useCallback((input) => {
    if (!input.trim()) {
      dispatch({ type: ACTIONS.SET_SUGGESTIONS, payload: [] });
      return;
    }

    const suggestions = getCitySuggestions(input);
    dispatch({ type: ACTIONS.SET_SUGGESTIONS, payload: suggestions });
  }, []);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    dispatch({ type: ACTIONS.TOGGLE_THEME });
  }, []);

  // Clear suggestions
  const clearSuggestions = useCallback(() => {
    dispatch({ type: ACTIONS.SET_SUGGESTIONS, payload: [] });
  }, []);

  const value = {
    ...state,
    getWeatherData: fetchWeatherData,
    getCitySuggestions: fetchCitySuggestions,
    toggleTheme,
    clearSuggestions,
    apiKeyInstructions: getAPIKeyInstructions()
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};

// Custom hook to use the weather context
export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};
