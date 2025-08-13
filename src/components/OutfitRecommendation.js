import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { getOutfitRecommendation } from '../utils/outfitRecommender';

const RecommendationContainer = styled(motion.div)`
  background: var(--bg-card);
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: var(--shadow);
  border: 1px solid var(--border-color);
  max-width: 500px;
  margin: 0 auto;
`;

const Title = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
  text-align: center;
`;

const Summary = styled.p`
  color: var(--text-secondary);
  text-align: center;
  margin-bottom: 2rem;
  line-height: 1.6;
  font-size: 0.875rem;
`;

const RecommendationsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const RecommendationItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 0.75rem;
  border: 1px solid var(--border-color);
  background: var(--bg-secondary);
  transition: all 0.2s ease;

  &:hover {
    transform: translateX(5px);
    box-shadow: var(--shadow);
  }
`;

const ItemIcon = styled.span`
  font-size: 1.5rem;
  width: 2rem;
  text-align: center;
`;

const ItemContent = styled.div`
  flex: 1;
`;

const ItemName = styled.p`
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
`;

const ItemReason = styled.p`
  font-size: 0.75rem;
  color: var(--text-secondary);
`;

const PriorityBadge = styled.span`
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  
  ${({ priority }) => {
    switch (priority) {
      case 'essential':
        return `
          background: #ef4444;
          color: white;
        `;
      case 'recommended':
        return `
          background: #f59e0b;
          color: white;
        `;
      case 'optional':
        return `
          background: #6b7280;
          color: white;
        `;
      default:
        return '';
    }
  }}
`;

const NoRecommendations = styled.div`
  text-align: center;
  color: var(--text-secondary);
  padding: 2rem;
  font-style: italic;
`;

const OutfitRecommendation = ({ weather }) => {
  if (!weather) return null;

  const recommendation = getOutfitRecommendation(weather);

  if (!recommendation || recommendation.recommendations.length === 0) {
    return (
      <RecommendationContainer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Title>Outfit Recommendations</Title>
        <NoRecommendations>
          No specific recommendations for current weather conditions.
        </NoRecommendations>
      </RecommendationContainer>
    );
  }

  return (
    <RecommendationContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Title>Outfit Recommendations</Title>
      <Summary>{recommendation.summary}</Summary>
      
      <RecommendationsList>
        {recommendation.recommendations.map((item, index) => (
          <RecommendationItem
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
          >
            <ItemIcon>{item.icon}</ItemIcon>
            <ItemContent>
              <ItemName>{item.item}</ItemName>
              <ItemReason>{item.reason}</ItemReason>
            </ItemContent>
            <PriorityBadge priority={item.type}>
              {item.type}
            </PriorityBadge>
          </RecommendationItem>
        ))}
      </RecommendationsList>
    </RecommendationContainer>
  );
};

export default OutfitRecommendation;
