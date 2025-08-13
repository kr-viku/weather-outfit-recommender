import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { getWeatherIcon } from '../utils/outfitRecommender';

const WeatherCardContainer = styled(motion.div)`
  background: var(--bg-card);
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: var(--shadow);
  border: 1px solid var(--border-color);
  text-align: center;
  max-width: 400px;
  margin: 0 auto;
`;

const CityName = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
`;

const Country = styled.p`
  color: var(--text-secondary);
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
`;

const WeatherIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const Temperature = styled.div`
  font-size: 3rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
`;

const FeelsLike = styled.p`
  color: var(--text-secondary);
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
`;

const Description = styled.p`
  font-size: 1.125rem;
  color: var(--text-primary);
  margin-bottom: 2rem;
  text-transform: capitalize;
`;

const WeatherDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const DetailItem = styled.div`
  text-align: center;
  padding: 1rem;
  background: var(--bg-secondary);
  border-radius: 0.75rem;
  border: 1px solid var(--border-color);
`;

const DetailLabel = styled.p`
  font-size: 0.75rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.25rem;
`;

const DetailValue = styled.p`
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
`;

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { 
    name, 
    country, 
    temp, 
    feels_like, 
    description, 
    icon, 
    humidity, 
    wind_speed, 
    pressure 
  } = weather;

  return (
    <WeatherCardContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <CityName>{name}</CityName>
      <Country>{country}</Country>
      
      <WeatherIcon>{getWeatherIcon(icon)}</WeatherIcon>
      
      <Temperature>{Math.round(temp)}°C</Temperature>
      <FeelsLike>Feels like {Math.round(feels_like)}°C</FeelsLike>
      
      <Description>{description}</Description>
      
      <WeatherDetails>
        <DetailItem>
          <DetailLabel>Humidity</DetailLabel>
          <DetailValue>{humidity}%</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>Wind Speed</DetailLabel>
          <DetailValue>{wind_speed} km/h</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>Pressure</DetailLabel>
          <DetailValue>{pressure} hPa</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>Condition</DetailLabel>
          <DetailValue>{description}</DetailValue>
        </DetailItem>
      </WeatherDetails>
    </WeatherCardContainer>
  );
};

export default WeatherCard;
