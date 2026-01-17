import { useState, useEffect } from "react";
import Counter from './Components/Counter';
import ToDo from './Components/ToDo';
import ThemeToggle from './Components/ThemeToggle';
import SimpleForm from './Components/SimpleForm';

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app-container">
      <header>
        <div>
          <h1>⚛️ FSD Unit-1 Experiment-1</h1>
          <p style={{ margin: '5px 0 0', opacity: 0.7, fontSize: '0.9rem' }}>Single Page Application Demo</p>
        </div>
        {/* Experiment 3 serves as the global control now */}
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>

      <main className="experiments-grid">
        <Counter />
        <ToDo />
        <SimpleForm />
      </main>
    </div>
  );
}

export default App;
