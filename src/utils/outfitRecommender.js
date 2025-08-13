// Outfit recommendation logic based on weather conditions
export const getOutfitRecommendation = (weather) => {
  if (!weather) return null;

  const { temp, description, humidity, wind_speed } = weather;
  const recommendations = [];

  // Temperature-based recommendations
  if (temp < 10) {
    recommendations.push({
      type: 'essential',
      item: 'Heavy winter coat',
      icon: '🧥',
      reason: 'Very cold weather'
    });
    recommendations.push({
      type: 'essential',
      item: 'Warm hat and gloves',
      icon: '🧤',
      reason: 'Protect extremities from cold'
    });
  } else if (temp < 15) {
    recommendations.push({
      type: 'essential',
      item: 'Light jacket or coat',
      icon: '🧥',
      reason: 'Cool weather'
    });
  } else if (temp < 20) {
    recommendations.push({
      type: 'recommended',
      item: 'Light sweater or cardigan',
      icon: '🧶',
      reason: 'Mild weather'
    });
  } else if (temp > 25) {
    recommendations.push({
      type: 'essential',
      item: 'Light, breathable clothing',
      icon: '👕',
      reason: 'Warm weather'
    });
    recommendations.push({
      type: 'recommended',
      item: 'Sunglasses',
      icon: '🕶️',
      reason: 'Protect eyes from sun'
    });
  }

  // Weather condition-based recommendations
  const descriptionLower = description.toLowerCase();
  
  if (descriptionLower.includes('rain') || descriptionLower.includes('drizzle')) {
    recommendations.push({
      type: 'essential',
      item: 'Umbrella',
      icon: '☂️',
      reason: 'Rain protection'
    });
    recommendations.push({
      type: 'recommended',
      item: 'Waterproof shoes',
      icon: '👢',
      reason: 'Keep feet dry'
    });
  }

  if (descriptionLower.includes('snow')) {
    recommendations.push({
      type: 'essential',
      item: 'Waterproof boots',
      icon: '👢',
      reason: 'Snow protection'
    });
    recommendations.push({
      type: 'essential',
      item: 'Warm winter coat',
      icon: '🧥',
      reason: 'Snow and cold'
    });
  }

  if (descriptionLower.includes('clear') || descriptionLower.includes('sunny')) {
    recommendations.push({
      type: 'recommended',
      item: 'Sunglasses',
      icon: '🕶️',
      reason: 'Bright sunlight'
    });
    if (temp > 20) {
      recommendations.push({
        type: 'recommended',
        item: 'Sunscreen',
        icon: '🧴',
        reason: 'UV protection'
      });
    }
  }

  if (descriptionLower.includes('cloudy') || descriptionLower.includes('overcast')) {
    recommendations.push({
      type: 'optional',
      item: 'Light layer',
      icon: '🧥',
      reason: 'Variable conditions'
    });
  }

  // Wind-based recommendations
  if (wind_speed > 15) {
    recommendations.push({
      type: 'recommended',
      item: 'Windbreaker or jacket',
      icon: '🧥',
      reason: 'Windy conditions'
    });
  }

  // Humidity-based recommendations
  if (humidity > 70) {
    recommendations.push({
      type: 'optional',
      item: 'Moisture-wicking clothing',
      icon: '👕',
      reason: 'High humidity'
    });
  }

  // Sort recommendations by priority (essential > recommended > optional)
  const priorityOrder = { essential: 1, recommended: 2, optional: 3 };
  recommendations.sort((a, b) => priorityOrder[a.type] - priorityOrder[b.type]);

  return {
    recommendations,
    summary: generateSummary(recommendations, temp, description)
  };
};

const generateSummary = (recommendations, temp, description) => {
  
  let summary = '';
  
  if (temp < 10) {
    summary = 'Bundle up! It\'s quite cold out there.';
  } else if (temp < 15) {
    summary = 'A light jacket should keep you comfortable.';
  } else if (temp < 20) {
    summary = 'Perfect weather for a light sweater or jacket.';
  } else if (temp < 25) {
    summary = 'Pleasant weather - dress comfortably!';
  } else {
    summary = 'Stay cool and comfortable in light clothing.';
  }

  if (description.toLowerCase().includes('rain')) {
    summary += ' Don\'t forget your umbrella!';
  } else if (description.toLowerCase().includes('sunny') || description.toLowerCase().includes('clear')) {
    summary += ' Sunglasses recommended for the bright conditions.';
  }

  return summary;
};

// Get weather icon based on OpenWeatherMap icon codes
export const getWeatherIcon = (iconCode) => {
  const iconMap = {
    '01d': '☀️', // clear sky day
    '01n': '🌙', // clear sky night
    '02d': '⛅', // few clouds day
    '02n': '☁️', // few clouds night
    '03d': '☁️', // scattered clouds
    '03n': '☁️',
    '04d': '☁️', // broken clouds
    '04n': '☁️',
    '09d': '🌧️', // shower rain
    '09n': '🌧️',
    '10d': '🌦️', // rain day
    '10n': '🌧️', // rain night
    '11d': '⛈️', // thunderstorm
    '11n': '⛈️',
    '13d': '🌨️', // snow
    '13n': '🌨️',
    '50d': '🌫️', // mist
    '50n': '🌫️'
  };

  return iconMap[iconCode] || '🌤️';
};
