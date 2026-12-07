import React, { createContext, useContext, useState, ReactNode } from 'react';

// Definindo a interface para o tema
export type SheetTheme = {
  headerBackgroundColorPri: string;
  headerBackgroundColorSec: string;
  headerTextColor: string;
  bodyBackgroundColorPri: string;
  bodyBackgroundColorSec: string;
  bodyTextColor: string;
}

// Tipagem do contexto (valores e função para modificar o tema)
type ThemeContextProps = {
  theme: SheetTheme;
  setTheme: React.Dispatch<React.SetStateAction<SheetTheme>>;
}

// Criando o contexto com tipo, inicializando como undefined
const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

// Hook customizado para facilitar o uso do contexto
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return context;
};

// Tipando as props do ThemeProvider
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // Definindo o estado inicial com tipagem correta
  const [theme, setTheme] = useState<SheetTheme>({
    headerBackgroundColorPri: '#111054',
    headerBackgroundColorSec: '#0121A0',
    headerTextColor: '#eee',
    bodyBackgroundColorPri: '#7DA4CA',
    bodyBackgroundColorSec: '#4182C8',
    bodyTextColor: '#111',
  });

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
