import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext({
  registeredIds: [],
  toggleRegister: () => {},
  isRegistered: () => false,
});

export function AppProvider({ children }) {
  const [registeredIds, setRegisteredIds] = useState(['EV01']);

  const toggleRegister = (id) => {
    setRegisteredIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const isRegistered = (id) => registeredIds.includes(id);

  return (
    <AppContext.Provider value={{ registeredIds, toggleRegister, isRegistered }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
