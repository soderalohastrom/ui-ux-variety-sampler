import { useState, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';
import './ThemePanel.css';

export function ThemePanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { themes, themeId, mode, selectTheme, toggleMode, canToggleMode } = useTheme();

  // Keyboard shortcut: Cmd/Ctrl + T
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 't') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleThemeSelect = (id: string) => {
    selectTheme(id);
    setIsOpen(false); // Auto-close after selection
  };

  return (
    <>
      {/* Toggle Button - Always Visible, hover to open */}
      <button
        className="theme-panel-toggle"
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        aria-label="Toggle theme panel"
        title="Toggle theme panel (Ctrl+T)"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      </button>

      {/* Panel */}
      <div className={`theme-panel ${isOpen ? 'open' : ''}`}>
        <div className="theme-panel-header">
          <h3>Themes</h3>
          <button className="theme-panel-close" onClick={() => setIsOpen(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Light/Dark Toggle */}
        <div className="mode-toggle-container">
          <span className={mode === 'light' ? 'active' : ''}>Light</span>
          <button
            className={`mode-toggle ${!canToggleMode ? 'disabled' : ''}`}
            onClick={toggleMode}
            disabled={!canToggleMode}
            aria-label="Toggle light/dark mode"
          >
            <div className={`mode-toggle-thumb ${mode}`} />
          </button>
          <span className={mode === 'dark' ? 'active' : ''}>Dark</span>
        </div>

        {/* Theme List */}
        <div className="theme-list">
          {themes.map((theme) => (
            <button
              key={theme.id}
              className={`theme-button ${themeId === theme.id ? 'active' : ''}`}
              onClick={() => handleThemeSelect(theme.id)}
            >
              <div className="theme-swatches">
                {theme.colors.map((color, i) => (
                  <div
                    key={i}
                    className="theme-swatch"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span className="theme-name">{theme.name}</span>
              {themeId === theme.id && (
                <svg className="theme-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
          ))}
        </div>

        <div className="theme-panel-footer">
          <kbd>Ctrl</kbd> + <kbd>T</kbd> to toggle
        </div>
      </div>

      {/* Backdrop */}
      {isOpen && <div className="theme-panel-backdrop" onClick={() => setIsOpen(false)} />}
    </>
  );
}
