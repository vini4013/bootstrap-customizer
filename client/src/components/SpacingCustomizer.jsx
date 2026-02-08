import React, { useState } from 'react';
import '../styles/SpacingCustomizer.css';

const SpacingCustomizer = ({ onSpacingChange }) => {
  const [spacing, setSpacing] = useState({
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '3rem',
    xxl: '4rem'
  });

  const handleSpacingChange = (spaceName, value) => {
    const updatedSpacing = { ...spacing, [spaceName]: value };
    setSpacing(updatedSpacing);
    onSpacingChange(updatedSpacing);
  };

  return (
    <div className="spacing-customizer">
      <h3>Spacing Scale</h3>
      <div className="spacing-inputs">
        {Object.entries(spacing).map(([name, value]) => (
          <div key={name} className="spacing-input-group">
            <label htmlFor={`spacing-${name}`}>{name.toUpperCase()}</label>
            <input
              type="text"
              id={`spacing-${name}`}
              value={value}
              onChange={(e) => handleSpacingChange(name, e.target.value)}
              placeholder="e.g., 1rem, 16px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpacingCustomizer;
