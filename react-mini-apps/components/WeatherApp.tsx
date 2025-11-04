
import React, { useState } from 'react';
import axios from 'axios';
import { WeatherData } from '../types';

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async () => {
    if (!city) {
      setError('Vui lòng nhập tên thành phố.');
      return;
    }
    setLoading(true);
    setError(null);
    setWeather(null);
    try {
      const response = await axios.get<WeatherData>(`https://wttr.in/${city}?format=j1`);
      if (response.data && response.data.current_condition) {
        setWeather(response.data);
      } else {
        throw new Error("Không tìm thấy dữ liệu thời tiết.");
      }
    } catch (err) {
      setError('Không thể lấy dữ liệu thời tiết. Vui lòng thử lại với một thành phố khác.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchWeather();
  };
  
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden md:max-w-2xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-600 dark:text-blue-400">Ứng dụng Thời tiết</h2>
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Nhập tên thành phố (ví dụ: Hanoi)"
          className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:bg-blue-400 dark:disabled:bg-blue-800 transition-colors"
        >
          {loading ? 'Đang tải...' : 'Tìm kiếm'}
        </button>
      </form>

      {error && <p className="mt-6 text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-3 rounded-md">{error}</p>}
      
      {weather && (
        <div className="mt-8 p-6 bg-blue-50 dark:bg-gray-700 rounded-lg">
          <h3 className="text-xl font-semibold text-center">
            Thời tiết tại {weather.nearest_area[0].areaName[0].value}, {weather.nearest_area[0].country[0].value}
          </h3>
          <div className="flex flex-col items-center mt-4">
            <p className="text-5xl font-bold">{weather.current_condition[0].temp_C}°C</p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">{weather.current_condition[0].weatherDesc[0].value}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
