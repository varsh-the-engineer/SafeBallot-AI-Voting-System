import React from 'react';

interface LoaderProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Loader({ message = 'Loading...', size = 'md' }: LoaderProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
      <div 
        className={`${sizeClasses[size]} border-blue-100 border-t-blue-600 rounded-full animate-spin`}
        role="status"
        aria-label="loading"
      />
      {message && (
        <p className="mt-4 text-sm font-medium text-slate-600 tracking-wide animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
}
