# Weather Dashboard

A simple, clean, and responsive weather dashboard web application that displays current weather conditions and a 5-day temperature forecast for any city.

## Features

- 🌤️ **Current Weather Display**: View temperature, weather conditions, humidity, and wind speed
- 📊 **5-Day Forecast Chart**: Interactive line chart showing temperature trends using Chart.js
- 🔍 **City Search**: Search for weather information by city name
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Color-Coded UI**: Visual indicators based on temperature (cold, moderate, warm, hot)
- 📝 **Recent Searches**: Quick access to your recently searched cities (stored in localStorage)
- ⚡ **Weather Icons**: Visual representation of weather conditions

## Tech Stack

- **HTML5**: Structure and semantic markup
- **CSS3**: Responsive styling with modern design
- **Vanilla JavaScript**: No frameworks, pure JavaScript
- **Chart.js**: Beautiful and interactive charts
- **OpenWeatherMap API**: Real-time weather data

## Setup Instructions

### 1. Get an API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API keys section
4. Copy your API key

### 2. Configure the API Key

1. Open `script.js`
2. Find the line: `const API_KEY = 'YOUR_API_KEY';`
3. Replace `'YOUR_API_KEY'` with your actual API key:
   ```javascript
   const API_KEY = 'your-actual-api-key-here';
   ```

### 3. Run the Application

Simply open `index.html` in your web browser. No build process or server required!

**Option 1: Direct File Opening**
- Double-click `index.html` to open it in your default browser

**Option 2: Local Server (Recommended)**
- Use a local development server for better performance:
  ```bash
  # Using Python 3
  python -m http.server 8000
  
  # Using Node.js (http-server)
  npx http-server
  
  # Using PHP
  php -S localhost:8000
  ```
- Then navigate to `http://localhost:8000` in your browser

## Usage

1. **Search for a City**: Enter a city name in the search box and click "Search" or press Enter
2. **View Current Weather**: See temperature, conditions, humidity, and wind speed
3. **Check Forecast**: Scroll down to view the 5-day temperature forecast chart
4. **Quick Access**: Click on any city in the "Recent searches" section to quickly view its weather

## Project Structure

```
WeatherDashboard/
│
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # JavaScript functionality and API integration
└── README.md       # This file
```

## API Information

This application uses the OpenWeatherMap API:
- **Current Weather API**: For real-time weather data
- **5-Day Forecast API**: For forecast information

**Free Tier Limits:**
- 60 calls per minute
- 1,000,000 calls per month

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features in Detail

### Current Weather Display
- City name and country
- Current date and time
- Weather icon and description
- Temperature in Celsius
- Feels-like temperature
- Humidity percentage
- Wind speed in m/s

### Forecast Chart
- Interactive line chart showing 5-day temperature trend
- Hover tooltips for detailed information
- Responsive design that adapts to screen size

### Recent Searches
- Automatically saves your last 5 searches
- Stored in browser's localStorage
- Click any recent city to quickly view its weather

## Error Handling

The application includes comprehensive error handling for:
- Invalid city names
- Network errors
- API key issues
- Missing API responses

## Customization

You can easily customize:
- **Colors**: Modify the CSS variables and gradient colors in `styles.css`
- **Chart Style**: Adjust Chart.js configuration in `script.js`
- **Number of Forecast Days**: Change the slice limit in `processForecastData()` function
- **Recent Searches Limit**: Modify the slice value in `saveRecentSearch()` function

## License

This project is open source and available for personal and educational use.

## Support

For issues or questions:
- Check that your API key is correctly set in `script.js`
- Ensure you have an active internet connection
- Verify the city name spelling
- Check browser console for detailed error messages

---

**Enjoy your weather dashboard! 🌤️**

