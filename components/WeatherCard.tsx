
import React from 'react';
import { WeatherData, TranslatedWeatherData } from '../types';
import { WeatherIcon } from './WeatherIcon';

interface WeatherCardProps {
  weatherData: WeatherData;
  translatedData: TranslatedWeatherData | null;
  isArabic: boolean;
  onToggleLanguage: () => void;
  isTranslating: boolean;
}

const InfoItem: React.FC<{ label: string; value: string | number; unit?: string }> = ({ label, value, unit }) => (
    <div className="flex flex-col items-center text-center">
        <span className="text-sm text-slate-400">{label}</span>
        <span className="text-lg font-semibold">{value} {unit}</span>
    </div>
);


export const WeatherCard: React.FC<WeatherCardProps> = ({
  weatherData,
  translatedData,
  isArabic,
  onToggleLanguage,
  isTranslating
}) => {
  const displayCity = isArabic && translatedData ? translatedData.city : weatherData.city;
  const displayCondition = isArabic && translatedData ? translatedData.condition : weatherData.condition;

  return (
    <div className="w-full max-w-md bg-slate-800/50 rounded-2xl shadow-2xl backdrop-blur-sm border border-slate-700 p-6 relative overflow-hidden transition-all duration-500 animate-fade-in">
        <div className="absolute top-4 right-4">
            <button
                onClick={onToggleLanguage}
                disabled={isTranslating}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 flex items-center ${
                isTranslating ? 'bg-slate-600 cursor-wait' : 'bg-slate-700 hover:bg-slate-600'
                }`}
            >
                {isTranslating ? (
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : null}
                {isArabic ? 'English' : 'العربية'}
            </button>
        </div>

        <div className={`flex flex-col items-center text-center transition-all duration-300 ${isArabic ? 'rtl' : 'ltr'}`}>
            <h2 className={`text-3xl font-bold text-sky-300 ${isArabic ? 'font-serif' : ''}`}>{displayCity}</h2>
            <div className="my-6">
                <WeatherIcon condition={weatherData.condition} />
            </div>
            <p className="text-6xl font-extrabold tracking-tighter">
                {weatherData.temperature}°<span className="text-4xl align-top">C</span>
            </p>
            <p className={`mt-2 text-2xl text-slate-300 ${isArabic ? 'font-serif' : ''}`}>{displayCondition}</p>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-700 flex justify-around">
            <InfoItem label="Humidity" value={weatherData.humidity} unit="%" />
            <InfoItem label="Wind Speed" value={weatherData.windSpeed} unit="km/h" />
        </div>
    </div>
  );
};
