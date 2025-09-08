import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full text-center py-6">
      <p className="text-slate-500 text-sm">
        Created by{' '}
        <a
          href="https://satwrabbas.github.io/portofolio/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-sky-400 hover:text-sky-300 transition-colors duration-300"
          aria-label="Creator's portfolio"
        >
          SATWR
        </a>
      </p>
    </footer>
  );
};
