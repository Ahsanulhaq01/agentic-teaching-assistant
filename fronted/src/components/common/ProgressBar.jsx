import React from 'react';

export const ProgressBar = ({
  value,
  height = 8,
  showLabel = false,
  className = '',
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const isSuccess = clamped === 100;

  return (
    <div className={`progress-wrapper ${className}`} style={{ width: '100%' }}>
      {showLabel && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '4px',
            fontSize: '0.8rem',
            color: '#64748B',
          }}
        >
          <span>Progress</span>
          <span style={{ fontWeight: 600, color: '#0F172A' }}>{clamped}%</span>
        </div>
      )}
      <div
        className="progress-bar-container"
        style={{ height: `${height}px` }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`progress-bar-fill ${isSuccess ? 'success' : ''}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};
