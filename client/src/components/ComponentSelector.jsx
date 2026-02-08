import React, { useState } from 'react';
import '../styles/ComponentSelector.css';

const COMPONENTS = [
  { id: 'accordion', label: 'Accordion' },
  { id: 'alert', label: 'Alert' },
  { id: 'badge', label: 'Badge' },
  { id: 'button', label: 'Button' },
  { id: 'card', label: 'Card' },
  { id: 'carousel', label: 'Carousel' },
  { id: 'dropdown', label: 'Dropdown' },
  { id: 'form', label: 'Form' },
  { id: 'listGroup', label: 'List Group' },
  { id: 'modal', label: 'Modal' },
  { id: 'navbar', label: 'Navbar' },
  { id: 'pagination', label: 'Pagination' },
  { id: 'progress', label: 'Progress' },
  { id: 'table', label: 'Table' },
  { id: 'tooltip', label: 'Tooltip' },
  { id: 'offcanvas', label: 'Offcanvas' }
];

const ComponentSelector = ({ onComponentsChange }) => {
  const [selectedComponents, setSelectedComponents] = useState(
    COMPONENTS.map(c => c.id)
  );

  const handleComponentToggle = (componentId) => {
    const updated = selectedComponents.includes(componentId)
      ? selectedComponents.filter(c => c !== componentId)
      : [...selectedComponents, componentId];
    
    setSelectedComponents(updated);
    onComponentsChange(updated);
  };

  const handleSelectAll = () => {
    const allIds = COMPONENTS.map(c => c.id);
    setSelectedComponents(allIds);
    onComponentsChange(allIds);
  };

  const handleDeselectAll = () => {
    setSelectedComponents([]);
    onComponentsChange([]);
  };

  return (
    <div className="component-selector">
      <div className="selector-header">
        <h3>Bootstrap Components</h3>
        <div className="selector-actions">
          <button onClick={handleSelectAll} className="btn-link">Select All</button>
          <button onClick={handleDeselectAll} className="btn-link">Deselect All</button>
        </div>
      </div>
      <div className="components-grid">
        {COMPONENTS.map(component => (
          <label key={component.id} className="component-checkbox">
            <input
              type="checkbox"
              checked={selectedComponents.includes(component.id)}
              onChange={() => handleComponentToggle(component.id)}
            />
            <span>{component.label}</span>
          </label>
        ))}
      </div>
      <p className="selection-info">
        Selected: {selectedComponents.length} / {COMPONENTS.length} components
      </p>
    </div>
  );
};

export default ComponentSelector;
