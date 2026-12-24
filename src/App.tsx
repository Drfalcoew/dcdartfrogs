import React from 'react';
import { Router } from './routes/Router';
import { AuthProvider } from './context/AuthContext';
import './styles/globals.css';
import './styles/design.css';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
};

export default App;
