
import React, { useState, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { Loader } from './components/Loader';
import { fetchWeather, translateWeather } from './services/geminiService';
import { WeatherData, TranslatedWeatherData } from './types';
import { Map } from './components/Map';
import { Footer } from './components/Footer';

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [translatedData, setTranslatedData] = useState<TranslatedWeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isArabic, setIsArabic] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  const handleSearch = useCallback(async (city: string) => {
    if (!city) return;
    setIsLoading(true);
    setError(null);
    setWeatherData(null);
    setTranslatedData(null);
    setIsArabic(false);

    try {
      const data = await fetchWeather(city);
      setWeatherData(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleToggleLanguage = useCallback(async () => {
      if (!weatherData) return;

      const newIsArabic = !isArabic;
      setIsArabic(newIsArabic);

      if (newIsArabic && !translatedData) {
          setIsTranslating(true);
          try {
              const translation = await translateWeather(weatherData);
              setTranslatedData(translation);
          } catch (err) {
              if (err instanceof Error) {
                  setError(err.message);
              } else {
                  setError('An unknown error occurred during translation.');
              }
              setIsArabic(false); // Revert on error
          } finally {
              setIsTranslating(false);
          }
      }
  }, [isArabic, weatherData, translatedData]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 text-white font-sans flex flex-col p-4 sm:p-6">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center flex-grow">
        <header className="text-center my-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
            AI Weather Translator
          </h1>
          <p className="mt-2 text-lg text-slate-400">
            Real-time weather, instantly translated by Gemini.
          </p>
        </header>

        <main className="w-full">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          <div className="mt-8 min-h-[300px] flex items-center justify-center">
            {isLoading ? (
              <Loader />
            ) : error ? (
              <div className="text-center bg-red-900/50 p-6 rounded-lg border border-red-700">
                <p className="text-xl font-semibold text-red-300">Error</p>
                <p className="text-red-400 mt-2">{error}</p>
              </div>
            ) : weatherData ? (
               <div className="flex flex-col items-center gap-8 w-full">
                  <WeatherCard
                    weatherData={weatherData}
                    translatedData={translatedData}
                    isArabic={isArabic}
                    onToggleLanguage={handleToggleLanguage}
                    isTranslating={isTranslating}
                  />
                  <Map 
                    latitude={weatherData.latitude} 
                    longitude={weatherData.longitude} 
                    city={weatherData.city}
                  />
              </div>
            ) : (
              <div className="text-center text-slate-500">
                <p>Enter a city to get the latest weather forecast.</p>
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;