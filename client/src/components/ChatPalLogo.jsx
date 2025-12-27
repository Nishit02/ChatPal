import React from 'react';

export default function ChatPalLogo({ width = 40, height = 40 }) {
  return (
    <div
      style={{
        width: `${width}px`,
        height: `${height}px`,
        borderRadius: '10px',
        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        fontSize: '20px',
        color: 'white',
        boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)',
      }}
      title="ChatPal"
    >
      <svg
        width={width * 0.6}
        height={height * 0.6}
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    </div>
  );
}
