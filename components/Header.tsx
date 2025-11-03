
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-indigo-800">
          GCESim
        </h1>
        <p className="text-slate-500">Your GCE Exam Simulator</p>
      </div>
    </header>
  );
};
