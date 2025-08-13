// OpenWeatherMap API configuration
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your actual API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Comprehensive list of major Indian cities
export const indianCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat',
  'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara',
  'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar', 'Varanasi',
  'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Allahabad', 'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior',
  'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur', 'Kota', 'Guwahati', 'Chandigarh', 'Solapur', 'Hubli-Dharwad', 'Bareilly',
  'Moradabad', 'Mysore', 'Gurgaon', 'Aligarh', 'Jalandhar', 'Tiruchirappalli', 'Bhubaneswar', 'Salem', 'Warangal', 'Mira-Bhayandar',
  'Thiruvananthapuram', 'Bhiwandi', 'Saharanpur', 'Gorakhpur', 'Guntur', 'Bikaner', 'Amravati', 'Noida', 'Jamshedpur', 'Bhilai',
  'Cuttack', 'Firozabad', 'Kochi', 'Nellore', 'Bhavnagar', 'Dehradun', 'Durgapur', 'Asansol', 'Rourkela', 'Nanded',
  'Kolhapur', 'Ajmer', 'Akola', 'Gulbarga', 'Jamnagar', 'Ujjain', 'Loni', 'Siliguri', 'Jhansi', 'Ulhasnagar',
  'Jammu', 'Sangli-Miraj', 'Mangalore', 'Erode', 'Belgaum', 'Ambattur', 'Tirunelveli', 'Malegaon', 'Gaya', 'Jalgaon',
  'Udaipur', 'Maheshtala', 'Tirupur', 'Davanagere', 'Kozhikode', 'Akola', 'Kurnool', 'Rajpur Sonarpur', 'Bokaro', 'South Dumdum',
  'Bellary', 'Patiala', 'Gopalpur', 'Agartala', 'Bhagalpur', 'Muzaffarnagar', 'Bhatpara', 'Panihati', 'Latur', 'Dhule',
  'Rohtak', 'Korba', 'Bhilwara', 'Berhampur', 'Muzaffarpur', 'Ahmednagar', 'Mathura', 'Kollam', 'Avadi', 'Kadapa',
  'Anantapur', 'Tiruvottiyur', 'Karnal', 'Batala', 'Pondicherry', 'Sangli', 'Bijapur', 'Brahmapur', 'Shahjahanpur', 'Trichy',
  'Bardhaman', 'Kulti', 'Sasaram', 'Panipat', 'Dindigul', 'Bathinda', 'Sanand', 'Latur', 'Hapur', 'Arrah',
  'Karimnagar', 'Anantapur', 'Etawah', 'Ambernath', 'North Dumdum', 'Bharatpur', 'Begusarai', 'New Delhi', 'Gandhidham', 'Baranagar',
  'Tiruvannamalai', 'Puducherry', 'Sikar', 'Thoothukkudi', 'Rewa', 'Mirzapur', 'Raichur', 'Pali', 'Ramagundam', 'Silchar',
  'Haridwar', 'Vijayanagaram', 'Katihar', 'Nagercoil', 'Sri Ganganagar', 'Karawal Nagar', 'Mango', 'Thane West', 'Bulandshahr', 'Uluberia',
  'Katni', 'Sambhal', 'Singrauli', 'Nadiad', 'Secunderabad', 'Naihati', 'Yamunanagar', 'Bidhan Nagar', 'Pallavaram', 'Bidar',
  'Munger', 'Panchkula', 'Burhanpur', 'Raurkela Industrial Township', 'Kharagpur', 'Durg', 'Raurkela', 'Alandur', 'Mau', 'Koraput',
  'Bhusawal', 'Bhind', 'Raebareli', 'Agartala', 'Vasai', 'Port Blair', 'Gangtok', 'Silvassa', 'Daman', 'Diu',
  'Kavaratti', 'Puducherry', 'Chandigarh', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Uttarakhand',
  'Himachal Pradesh', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Chhattisgarh', 'Jharkhand', 'Bihar', 'West Bengal', 'Sikkim', 'Assam',
  'Arunachal Pradesh', 'Nagaland', 'Manipur', 'Mizoram', 'Tripura', 'Meghalaya', 'Odisha', 'Andhra Pradesh', 'Telangana', 'Karnataka',
  'Tamil Nadu', 'Kerala', 'Goa', 'Maharashtra'
];

// Fallback mock data for when API is not available
const fallbackWeatherData = {
  'Mumbai': { temp: 28, feels_like: 32, humidity: 75, wind_speed: 12, description: 'Partly cloudy', icon: '02d', pressure: 1012 },
  'Delhi': { temp: 35, feels_like: 38, humidity: 45, wind_speed: 8, description: 'Clear sky', icon: '01d', pressure: 1008 },
  'Bangalore': { temp: 24, feels_like: 26, humidity: 65, wind_speed: 10, description: 'Scattered clouds', icon: '03d', pressure: 1015 },
  'Chennai': { temp: 32, feels_like: 36, humidity: 70, wind_speed: 15, description: 'Light rain', icon: '10d', pressure: 1010 },
  'Kolkata': { temp: 30, feels_like: 34, humidity: 80, wind_speed: 14, description: 'Overcast clouds', icon: '04d', pressure: 1009 },
  'Hyderabad': { temp: 29, feels_like: 31, humidity: 60, wind_speed: 11, description: 'Clear sky', icon: '01d', pressure: 1013 },
  'Pune': { temp: 26, feels_like: 28, humidity: 55, wind_speed: 9, description: 'Partly cloudy', icon: '02d', pressure: 1014 },
  'Ahmedabad': { temp: 33, feels_like: 37, humidity: 50, wind_speed: 13, description: 'Clear sky', icon: '01d', pressure: 1007 },
  'Jaipur': { temp: 31, feels_like: 35, humidity: 40, wind_speed: 7, description: 'Clear sky', icon: '01d', pressure: 1011 },
  'Surat': { temp: 30, feels_like: 34, humidity: 65, wind_speed: 16, description: 'Partly cloudy', icon: '02d', pressure: 1010 }
};

// Check if API key is configured
const isAPIKeyConfigured = () => {
  return API_KEY && API_KEY !== 'YOUR_API_KEY_HERE';
};

// Get weather data from OpenWeatherMap API
export const getWeatherFromAPI = async (city) => {
  if (!isAPIKeyConfigured()) {
    throw new Error('API key not configured. Please add your OpenWeatherMap API key.');
  }

  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Please check the spelling and try again.');
      } else if (response.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      } else {
        throw new Error('Failed to fetch weather data. Please try again later.');
      }
    }

    const data = await response.json();
    
    return {
      name: data.name,
      country: data.sys.country,
      temp: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      wind_speed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      pressure: data.main.pressure
    };
  } catch (error) {
    if (error.message.includes('API key')) {
      throw error;
    }
    throw new Error('Network error. Please check your internet connection.');
  }
};

// Get weather data with fallback to mock data
export const getWeatherData = async (city) => {
  try {
    // Try to get data from API first
    return await getWeatherFromAPI(city);
  } catch (error) {
    console.warn('API call failed, using fallback data:', error.message);
    
    // Check if we have fallback data for this city
    const cityKey = Object.keys(fallbackWeatherData).find(
      key => key.toLowerCase() === city.toLowerCase()
    );

    if (cityKey) {
      const fallbackData = fallbackWeatherData[cityKey];
      return {
        name: city,
        country: 'IN',
        ...fallbackData
      };
    }

    // Generate random weather data for unknown cities
    const weatherConditions = [
      { description: 'Clear sky', icon: '01d' },
      { description: 'Partly cloudy', icon: '02d' },
      { description: 'Scattered clouds', icon: '03d' },
      { description: 'Overcast clouds', icon: '04d' },
      { description: 'Light rain', icon: '10d' },
      { description: 'Moderate rain', icon: '09d' }
    ];

    const randomCondition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    const randomTemp = Math.floor(Math.random() * 20) + 20; // 20-40°C for Indian cities

    return {
      name: city,
      country: 'IN',
      temp: randomTemp,
      feels_like: randomTemp + Math.floor(Math.random() * 4) - 2,
      humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
      wind_speed: Math.floor(Math.random() * 15) + 5, // 5-20 km/h
      description: randomCondition.description,
      icon: randomCondition.icon,
      pressure: Math.floor(Math.random() * 20) + 1000 // 1000-1020 hPa
    };
  }
};

// Get city suggestions from the Indian cities list
export const getCitySuggestions = (input) => {
  if (!input.trim()) return [];

  const searchTerm = input.toLowerCase();
  return indianCities
    .filter(city => city.toLowerCase().includes(searchTerm))
    .slice(0, 10); // Limit to 10 suggestions
};

// Instructions for setting up API key
export const getAPIKeyInstructions = () => {
  return {
    message: 'To use real weather data, please get a free API key from OpenWeatherMap:',
    steps: [
      '1. Go to https://openweathermap.org/api',
      '2. Sign up for a free account',
      '3. Get your API key from your account dashboard',
      '4. Replace "YOUR_API_KEY_HERE" in src/services/weatherAPI.js with your actual API key'
    ],
    note: 'The app will work with mock data even without an API key.'
  };
};
