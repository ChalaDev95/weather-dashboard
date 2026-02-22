// API Configuration
// IMPORTANT: Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key
// Get your free API key from: https://openweathermap.org/api
const API_KEY = 'b3669e34f0fe77d4f4036e13609b9eba';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const ICON_URL = 'https://openweathermap.org/img/wn/';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const loading = document.getElementById('loading');
const weatherSection = document.getElementById('weatherSection');
const chartSection = document.getElementById('chartSection');
const recentList = document.getElementById('recentList');

// Chart instance
let forecastChart = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Load recent searches from localStorage
    loadRecentSearches();
    
    // Add event listeners
    searchBtn.addEventListener('click', handleSearch);
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Check if API key is set
    if (API_KEY === 'YOUR_API_KEY') {
        showError('Please set your OpenWeatherMap API key in script.js');
    }
});

/**
 * Handle search button click
 */
async function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    // Hide error message
    hideError();
    
    // Show loading spinner
    showLoading();
    
    try {
        // Fetch current weather and forecast
        const [currentWeather, forecast] = await Promise.all([
            fetchCurrentWeather(city),
            fetchForecast(city)
        ]);
        
        // Display weather data
        displayCurrentWeather(currentWeather);
        displayForecastChart(forecast);
        
        // Save to recent searches
        saveRecentSearch(city);
        loadRecentSearches();
        
        // Clear input
        cityInput.value = '';
        
    } catch (error) {
        console.error('Error fetching weather data:', error);
        showError(error.message || 'Failed to fetch weather data. Please check the city name and try again.');
    } finally {
        hideLoading();
    }
}

/**
 * Fetch current weather data for a city
 */
async function fetchCurrentWeather(city) {
    const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error('City not found. Please check the spelling and try again.');
        } else if (response.status === 401) {
            throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
        } else {
            throw new Error('Failed to fetch weather data. Please try again later.');
        }
    }
    
    return await response.json();
}

/**
 * Fetch 5-day forecast data for a city
 */
async function fetchForecast(city) {
    const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error('City not found. Please check the spelling and try again.');
        } else if (response.status === 401) {
            throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
        } else {
            throw new Error('Failed to fetch forecast data. Please try again later.');
        }
    }
    
    return await response.json();
}

/**
 * Display current weather information
 */
function displayCurrentWeather(data) {
    // Update city name and date
    document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('dateTime').textContent = formatDateTime(new Date());
    
    // Update weather icon and description
    const iconCode = data.weather[0].icon;
    document.getElementById('weatherIcon').src = `${ICON_URL}${iconCode}@2x.png`;
    document.getElementById('weatherIcon').alt = data.weather[0].description;
    document.getElementById('weatherDescription').textContent = data.weather[0].description;
    
    // Update temperature
    const temp = Math.round(data.main.temp);
    document.getElementById('temperature').textContent = temp;
    
    // Update weather details
    document.getElementById('feelsLike').textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;
    
    // Apply color coding based on temperature
    const weatherCard = document.querySelector('.weather-card');
    weatherCard.classList.remove('cold', 'moderate', 'warm', 'hot');
    
    if (temp < 10) {
        weatherCard.classList.add('cold');
    } else if (temp < 20) {
        weatherCard.classList.add('moderate');
    } else if (temp < 30) {
        weatherCard.classList.add('warm');
    } else {
        weatherCard.classList.add('hot');
    }
    
    // Show weather section
    weatherSection.style.display = 'block';
}

/**
 * Display forecast chart using Chart.js
 */
function displayForecastChart(data) {
    // Process forecast data - get one data point per day (around noon)
    const forecastData = processForecastData(data.list);
    
    // Get canvas context
    const ctx = document.getElementById('forecastChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (forecastChart) {
        forecastChart.destroy();
    }
    
    // Create new chart
    forecastChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: forecastData.labels,
            datasets: [{
                label: 'Temperature (°C)',
                data: forecastData.temperatures,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#667eea',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return `Temperature: ${context.parsed.y}°C`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: 'Temperature (°C)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Date',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
    
    // Show chart section
    chartSection.style.display = 'block';
}

/**
 * Process forecast data to get one data point per day
 */
function processForecastData(list) {
    const dailyData = {};
    const labels = [];
    const temperatures = [];
    
    // Group data by date and get the temperature around noon (12:00)
    list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dateKey = date.toDateString();
        const hour = date.getHours();
        
        // Prefer data around noon (11-13), otherwise use the first available
        if (!dailyData[dateKey] || (hour >= 11 && hour <= 13)) {
            dailyData[dateKey] = {
                temp: Math.round(item.main.temp),
                date: date
            };
        }
    });
    
    // Convert to arrays and limit to 5 days
    const sortedDates = Object.keys(dailyData)
        .map(key => dailyData[key])
        .sort((a, b) => a.date - b.date)
        .slice(0, 5);
    
    sortedDates.forEach(item => {
        labels.push(formatDate(item.date));
        temperatures.push(item.temp);
    });
    
    return { labels, temperatures };
}

/**
 * Format date for display
 */
function formatDate(date) {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
}

/**
 * Format date and time for display
 */
function formatDateTime(date) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Save city to recent searches in localStorage
 */
function saveRecentSearch(city) {
    let recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    
    // Remove if already exists
    recentSearches = recentSearches.filter(item => item.toLowerCase() !== city.toLowerCase());
    
    // Add to beginning
    recentSearches.unshift(city);
    
    // Keep only last 5 searches
    recentSearches = recentSearches.slice(0, 5);
    
    // Save to localStorage
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
}

/**
 * Load and display recent searches
 */
function loadRecentSearches() {
    const recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    
    if (recentSearches.length === 0) {
        document.getElementById('recentSearches').style.display = 'none';
        return;
    }
    
    document.getElementById('recentSearches').style.display = 'block';
    recentList.innerHTML = '';
    
    recentSearches.forEach(city => {
        const item = document.createElement('span');
        item.className = 'recent-item';
        item.textContent = city;
        item.addEventListener('click', () => {
            cityInput.value = city;
            handleSearch();
        });
        recentList.appendChild(item);
    });
}

/**
 * Show error message
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

/**
 * Hide error message
 */
function hideError() {
    errorMessage.classList.remove('show');
}

/**
 * Show loading spinner
 */
function showLoading() {
    loading.classList.add('show');
    weatherSection.style.display = 'none';
    chartSection.style.display = 'none';
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    loading.classList.remove('show');
}

