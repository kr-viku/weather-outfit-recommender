# Weather-Based Outfit Recommender

A modern React application that provides weather information and personalized outfit recommendations based on current weather conditions. Built with React, styled-components, and Framer Motion for smooth animations.

## 🌟 Features

### Core Features
- **City Search**: Enter any city name to get current weather information
- **Weather Display**: Shows temperature, conditions, wind speed, humidity, and pressure
- **Outfit Recommendations**: Smart clothing suggestions based on weather conditions
- **Search History**: Tracks the last 5 searched cities for quick access

### Technical Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between themes with persistent storage
- **Auto-suggestions**: Real-time city suggestions while typing
- **Smooth Animations**: Beautiful transitions and micro-interactions
- **Error Handling**: Graceful error handling for API failures and invalid cities
- **Loading States**: Elegant loading indicators during data fetching

### Bonus Features
- **Debounced Search**: Optimized search with 300ms debounce
- **Hover-based API Info**: Compact API setup instructions on hover
- **Smart Auto-suggestions**: Intelligent city suggestions with click-to-select
- **Mock API**: Includes mock weather data for demonstration
- **Modern UI**: Clean, modern interface with attention to detail
- **Accessibility**: Keyboard navigation and screen reader friendly

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-outfit-recommender
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.js       # App header with theme toggle
│   ├── SearchBar.js    # City search with auto-suggestions
│   ├── WeatherCard.js  # Weather information display
│   ├── OutfitRecommendation.js # Clothing recommendations
│   ├── SearchHistory.js # Recent searches
│   ├── ErrorDisplay.js # Error handling component
│   ├── LoadingSpinner.js # Loading states
│   └── APIKeyInfo.js   # API setup instructions
├── context/            # React Context for state management
│   └── WeatherContext.js
├── services/           # API services
│   └── weatherAPI.js   # OpenWeatherMap API integration
├── utils/              # Utility functions
│   └── outfitRecommender.js
├── App.js              # Main application component
├── index.js            # Application entry point
└── index.css           # Global styles
```

## 🎯 Usage

1. **Search for a City**: Type a city name in the search bar
2. **Use Auto-suggestions**: Click on suggested cities from the dropdown
3. **View Weather**: See current temperature, conditions, and details
4. **Get Recommendations**: View personalized outfit suggestions
5. **Toggle Theme**: Switch between light and dark modes
6. **Access History**: Click on recent searches for quick access
7. **API Setup**: Hover over "API Setup Required" for setup instructions

## 🎨 Design Features

- **Modern UI**: Clean, minimalist design with smooth animations
- **Responsive Layout**: Adapts to different screen sizes
- **Theme Support**: Light and dark mode with CSS variables
- **Micro-interactions**: Hover effects, transitions, and animations
- **Typography**: Inter font family for excellent readability

## 🔧 Technical Stack

- **React 18**: Modern React with hooks and functional components
- **Styled Components**: CSS-in-JS for component styling
- **Framer Motion**: Animation library for smooth transitions
- **Context API**: State management for app-wide data
- **CSS Variables**: Dynamic theming and responsive design

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (up to 767px)

## 🎭 Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (not recommended)

## 🌐 Weather Data Sources

### Real Weather API (OpenWeatherMap) ✅
The application integrates with OpenWeatherMap API to provide real-time weather data for any city worldwide.

**To enable real weather data:**
1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Replace `YOUR_API_KEY_HERE` in `src/services/weatherAPI.js` with your actual API key
3. Restart the application

### Fallback Data
When API is not configured or unavailable, the app uses:
- **Mock data** for major Indian cities (Mumbai, Delhi, Bangalore, etc.)
- **Random generated data** for other cities

### Indian Cities Support ✅
The app includes comprehensive support for **200+ major Indian cities** including:
- **Metropolitan cities**: Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad
- **State capitals**: Jaipur, Lucknow, Patna, Bhopal, Chandigarh, etc.
- **Major districts**: All major cities across all Indian states and union territories

### Smart Auto-suggestions ✅
- **Real-time suggestions**: As you type, get instant city suggestions
- **Click-to-select**: Simply click on any suggested city to get weather
- **Debounced search**: Optimized performance with 300ms delay
- **Intelligent filtering**: Smart matching for partial city names

## 🎯 Outfit Recommendations

The recommendation system considers:
- **Temperature**: Different clothing for hot, mild, and cold weather
- **Weather Conditions**: Rain, snow, sunny, cloudy conditions
- **Wind Speed**: Windbreaker recommendations for windy conditions
- **Humidity**: Moisture-wicking clothing for high humidity

Recommendations are categorized as:
- **Essential**: Must-have items for current conditions
- **Recommended**: Suggested items for comfort
- **Optional**: Nice-to-have items

## 🔮 Future Enhancements

- 5-day weather forecast
- Location-based weather (GPS)
- More detailed outfit recommendations
- Weather alerts and notifications
- Offline support with service workers
- Weather maps integration
- Historical weather data
- Personalized outfit preferences

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue in the repository.
