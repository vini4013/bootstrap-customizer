import React, { useState } from 'react';
import ColorCustomizer from '../components/ColorCustomizer';
import SpacingCustomizer from '../components/SpacingCustomizer';
import ComponentSelector from '../components/ComponentSelector';
import { customizeAPI } from '../services/api';
import '../styles/Customizer.css';

const CustomizerPage = () => {
  const [colors, setColors] = useState({});
  const [spacing, setSpacing] = useState({});
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [customizationId, setCustomizationId] = useState(null);
  const [message, setMessage] = useState('');

  const handleGenerateCustomization = async () => {
    try {
      setLoading(true);
      setMessage('Generating customized Bootstrap...');

      const response = await customizeAPI.generateCustomBootstrap({
        colors,
        spacing,
        components
      });

      if (response.data.success) {
        setCustomizationId(response.data.customizationId);
        setMessage(`✓ Generated successfully! CSS: ${(response.data.preview.cssSize / 1024).toFixed(2)}KB`);
      }
    } catch (error) {
      setMessage(`✗ Error: ${error.response?.data?.error || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      setLoading(true);
      setMessage('Preparing download...');

      const response = await customizeAPI.downloadCustomBootstrap(customizationId);
      
      // Create blob and download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'bootstrap-custom.zip');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      
      setMessage('✓ Download started!');
    } catch (error) {
      setMessage(`✗ Download failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customizer-page">
      <header className="customizer-header">
        <h1>Bootstrap Customizer</h1>
        <p>Customize Bootstrap 5.3 theme and generate optimized bundles</p>
      </header>

      <div className="customizer-container">
        <div className="customizer-panel">
          <div className="customizer-section">
            <ColorCustomizer onColorsChange={setColors} />
          </div>

          <div className="customizer-section">
            <SpacingCustomizer onSpacingChange={setSpacing} />
          </div>

          <div className="customizer-section">
            <ComponentSelector onComponentsChange={setComponents} />
          </div>

          <div className="customizer-actions">
            <button
              onClick={handleGenerateCustomization}
              disabled={loading}
              className="btn-primary"
            >
              {loading ? 'Generating...' : 'Generate Customization'}
            </button>

            {customizationId && (
              <button
                onClick={handleDownload}
                disabled={loading}
                className="btn-success"
              >
                {loading ? 'Processing...' : 'Download Package'}
              </button>
            )}
          </div>

          {message && (
            <div className="message-box">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomizerPage;
