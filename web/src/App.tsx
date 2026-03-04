import { useState, useEffect } from 'react';
import './App.css';
import HomePage from './pages/HomePage';
import Sample2Page from './pages/Sample2Page';

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    // Listen for path changes (Vite HMR or manual updates)
    const handleLocationChange = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Simple Router
  if (path === '/sample2') {
    return <Sample2Page />;
  }

  return <HomePage />;
}

export default App;
