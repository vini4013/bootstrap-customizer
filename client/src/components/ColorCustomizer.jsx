import React, { useState } from 'react';
import '../styles/ColorCustomizer.css';

const ColorCustomizer = ({ onColorsChange }) => {
  const [colors, setColors] = useState({
    primary: '#0d6efd',
    secondary: '#6c757d',
    success: '#198754',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#0dcaf0',
    light: '#f8f9fa',
    dark: '#212529'
  });

  const handleColorChange = (colorName, value) => {
    const updatedColors = { ...colors, [colorName]: value };
    setColors(updatedColors);
    onColorsChange(updatedColors);
  };

  return (
    <div className="color-customizer">
      <h3>Theme Colors</h3>
      <div className="color-grid">
        {Object.entries(colors).map(([name, value]) => (
          <div key={name} className="color-input-group">
            <label htmlFor={`color-${name}`}>{name.charAt(0).toUpperCase() + name.slice(1)}</label>
            <div className="color-input-wrapper">
              <input
                type="color"
                id={`color-${name}`}
                value={value}
                onChange={(e) => handleColorChange(name, e.target.value)}
              />
              <input
                type="text"
                value={value}
                onChange={(e) => handleColorChange(name, e.target.value)}
                placeholder="#000000"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorCustomizer;
