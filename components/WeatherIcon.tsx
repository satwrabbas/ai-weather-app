
import React from 'react';
import { WeatherCondition } from '../types';

interface WeatherIconProps {
  condition: WeatherCondition;
}

const SunIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-yellow-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const CloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999A5.002 5.002 0 1012 5a4.5 4.5 0 00-9 4.5V15z" />
  </svg>
);

const RainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999A5.002 5.002 0 1012 5a4.5 4.5 0 00-9 4.5V15z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 19v1m4-1v1m4-1v1" />
  </svg>
);

const SnowIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v2m0 16v2m9-9h-2M5 12H3m14.657 7.657l-1.414-1.414M6.757 6.757L5.343 5.343m13.314 0l-1.414 1.414M6.757 17.243L5.343 18.657M12 7.5a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
  </svg>
);

const ThunderIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999A5.002 5.002 0 1012 5a4.5 4.5 0 00-9 4.5V15z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 19l-4-6h6l-4 7" />
    </svg>
);

export const WeatherIcon: React.FC<WeatherIconProps> = ({ condition }) => {
  switch (condition) {
    case 'Sunny':
    case 'Clear':
      return <SunIcon />;
    case 'Partly Cloudy':
    case 'Cloudy':
    case 'Mist':
    case 'Fog':
      return <CloudIcon />;
    case 'Rain':
    case 'Drizzle':
      return <RainIcon />;
    case 'Snow':
      return <SnowIcon />;
    case 'Thunderstorm':
        return <ThunderIcon/>;
    default:
      return <CloudIcon />;
  }
};
