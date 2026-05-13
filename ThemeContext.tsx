import { createContext, useContext, useEffect, useState } from 'react';
import './tokens/build/css/theme-postura.css'

// importo sempre e solo theme-postura perché ad oggi non abbiamo necessità di fare altrimenti
// se fosse necessario fare lo switch dei file di stile runtime o 
// caricarne un altro valutare il caricamento in base alla necessità (che ora non so predire)

type Theme = 'postura' | 'dark';
type ThemeContextType = { theme: Theme; toggleTheme: () => void };

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('postura');

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'postura' ? 'dark' : 'postura'));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
