import React, { createContext, useContext, useState } from 'react';

const TravelContext = createContext({
  favoriteIds: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
});

export function TravelProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(['TR01', 'TR02']);

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const isFavorite = (id) => favoriteIds.includes(id);

  return (
    <TravelContext.Provider value={{ favoriteIds, toggleFavorite, isFavorite }}>
      {children}
    </TravelContext.Provider>
  );
}

export const useTravel = () => useContext(TravelContext);
