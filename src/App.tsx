import { useState, useEffect } from 'react'
import './App.css'
import * as Sentry from '@sentry/react';

interface RiskLevel {
  name: string;
  value: number;
}

const probabilityLevels: RiskLevel[] = [
  { name: 'Muy baja', value: 1 },
  { name: 'Baja', value: 2 },
  { name: 'Media', value: 3 },
  { name: 'Alta', value: 4 },
  { name: 'Muy alta', value: 5 }
];

const impactLevels: RiskLevel[] = [
  { name: 'Muy bajo', value: 1 },
  { name: 'Bajo', value: 2 },
  { name: 'Medio', value: 3 },
  { name: 'Alto', value: 4 },
  { name: 'Muy alto', value: 5 }
];

// Add this button component to your app to test Sentry's error tracking
function ErrorButton() {
  return (
    <button
      onClick={() => {
        // Send a log before throwing the error
        Sentry.logger.info('User triggered test error', {
          action: 'test_error_button_click',
        });
        throw new Error('This is your first error!');
      }}
      className="error-test-button"
      style={{
        backgroundColor: '#e74c3c',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '12px',
        margin: '5px'
      }}
    >
      Break the world
    </button>
  );
}

function App() {
  const [probability, setProbability] = useState<number>(1);
  const [impact, setImpact] = useState<number>(1);
  const [riskId, setRiskId] = useState<string>('');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const calculateRisk = (): number => {
    return probability * impact;
  };

  const getRiskLevel = (riskValue: number): string => {
    if (riskValue <= 5) return 'Bajo';
    if (riskValue <= 12) return 'Medio';
    if (riskValue <= 20) return 'Alto';
    return 'Crítico';
  };

  const getRiskColor = (riskValue: number): string => {
    if (riskValue <= 5) return '#27ae60'; // Verde profesional
    if (riskValue <= 12) return '#f39c12'; // Naranja profesional
    if (riskValue <= 20) return '#e67e22'; // Naranja oscuro
    return '#e74c3c'; // Rojo profesional
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const riskValue = calculateRisk();
  const riskLevel = getRiskLevel(riskValue);
  const riskColor = getRiskColor(riskValue);

  return (
    <div className={`calculator-container ${isDarkMode ? 'dark-mode' : ''}`}>
      <h1>Calculadora de Riesgo</h1>
      
      <div className="calculator-layout">
        {/* Panel izquierdo: Inputs */}
        <div className="input-panel">
          <div className="input-section">
            <div className="input-group">
              <label htmlFor="risk-id">ID del Riesgo (opcional):</label>
              <input
                id="risk-id"
                type="text"
                value={riskId}
                onChange={(e) => setRiskId(e.target.value)}
                placeholder="ej: RI003"
                className="risk-input"
              />
            </div>

            <div className="input-group">
              <label htmlFor="probability">Probabilidad:</label>
              <select
                id="probability"
                value={probability}
                onChange={(e) => setProbability(Number(e.target.value))}
                className="risk-select"
              >
                {probabilityLevels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.name} ({level.value})
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="impact">Impacto:</label>
              <select
                id="impact"
                value={impact}
                onChange={(e) => setImpact(Number(e.target.value))}
                className="risk-select"
              >
                {impactLevels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.name} ({level.value})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Panel central: Resultado */}
        <div className="result-panel">
          <div className="result-section">
            <h2>Resultado del Cálculo</h2>
            <div className="calculation-display">
              <p className="calculation-formula">
                <strong>Riesgo = Probabilidad × Impacto</strong>
              </p>
              <p className="calculation-values">
                {riskId && <span className="risk-id">{riskId}: </span>}
                Probabilidad = <strong>{probabilityLevels.find(p => p.value === probability)?.name}</strong> ({probability}) × 
                Impacto = <strong>{impactLevels.find(i => i.value === impact)?.name}</strong> ({impact})
              </p>
              <div 
                className="risk-result"
                style={{ backgroundColor: riskColor }}
              >
                <span className="risk-value">{riskValue}</span>
                <span className="risk-level">({riskLevel})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel derecho: Escala */}
        <div className="scale-panel">
          <div className="legend-section">
            <h3>Escala de Riesgo</h3>
            <div className="legend-grid-vertical">
              <div className="legend-item" style={{ backgroundColor: '#27ae60' }}>
                <strong>1-5: Bajo</strong>
              </div>
              <div className="legend-item" style={{ backgroundColor: '#f39c12' }}>
                <strong>6-12: Medio</strong>
              </div>
              <div className="legend-item" style={{ backgroundColor: '#e67e22' }}>
                <strong>13-20: Alto</strong>
              </div>
              <div className="legend-item" style={{ backgroundColor: '#e74c3c' }}>
                <strong>21-25: Crítico</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Botón flotante de tema */}
      <button 
        className="theme-toggle-floating"
        onClick={toggleDarkMode}
        aria-label={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        title={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      >
        {isDarkMode ? '☀️' : '🌙'}
      </button>

      {/* Botón de prueba de Sentry */}
      <div style={{ position: 'fixed', bottom: '20px', left: '20px' }}>
        <ErrorButton />
      </div>
    </div>
  )
}

export default App
