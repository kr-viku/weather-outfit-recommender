import React from 'react';
import { useWeather } from '../context/WeatherContext';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
  color: white;
  padding: 1.5rem 0;
  box-shadow: var(--shadow);
`;

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: 700;
`;

const LogoIcon = styled.span`
  font-size: 2rem;
`;

const ThemeToggle = styled.button`
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-1px);
  }
`;

const Header = () => {
  const { theme, toggleTheme } = useWeather();

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo>
          <LogoIcon>🌤️</LogoIcon>
          <span>Weather Outfit Recommender</span>
        </Logo>
        <ThemeToggle onClick={toggleTheme}>
          {theme === 'light' ? '🌙' : '☀️'}&nbsp;&nbsp;
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </ThemeToggle>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
