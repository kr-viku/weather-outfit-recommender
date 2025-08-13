import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const InfoContainer = styled(motion.div)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 1rem;
  padding: 1rem;
  box-shadow: var(--shadow);
  max-width: 300px;
  font-size: 0.875rem;
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 1000;
  margin-top: 0.5rem;
`;

const TriggerButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: var(--shadow);

  &:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-lg);
  }
`;

const Container = styled.div`
  position: relative;
`;

const Title = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Message = styled.p`
  margin-bottom: 0.75rem;
  line-height: 1.4;
  opacity: 0.9;
  font-size: 0.8rem;
`;

const StepsList = styled.ol`
  margin-bottom: 0.75rem;
  padding-left: 1rem;
  font-size: 0.75rem;
`;

const Step = styled.li`
  margin-bottom: 0.25rem;
  line-height: 1.3;
`;

const Note = styled.p`
  font-size: 0.7rem;
  opacity: 0.8;
  font-style: italic;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 0.5rem;
  margin-top: 0.5rem;
`;

const Link = styled.a`
  color: #ffd700;
  text-decoration: none;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

const APIKeyInfo = ({ instructions }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!instructions) return null;

  return (
    <Container
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <TriggerButton>
        🔑 API Setup Required
      </TriggerButton>
      
      <AnimatePresence>
        {isHovered && (
          <InfoContainer
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Title>
              <span>🔑</span>
              API Setup Required
            </Title>
            
            <Message>{instructions.message}</Message>
            
            <StepsList>
              {instructions.steps.map((step, index) => (
                <Step key={index}>{step}</Step>
              ))}
            </StepsList>
            
            <Note>
              <strong>Note:</strong> {instructions.note}
            </Note>
            
            <div style={{ marginTop: '0.5rem', textAlign: 'center' }}>
              <Link href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">
                Get API Key →
              </Link>
            </div>
          </InfoContainer>
        )}
      </AnimatePresence>
    </Container>
  );
};

export default APIKeyInfo;
