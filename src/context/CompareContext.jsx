import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [compareItems, setCompareItems] = useState(() => {
    try {
      const saved = localStorage.getItem('luxora_compare');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { addToast } = useToast();

  useEffect(() => {
    localStorage.setItem('luxora_compare', JSON.stringify(compareItems));
  }, [compareItems]);

  const toggleCompare = (product) => {
    const productId = product.id || product._id;
    const exists = compareItems.some((item) => (item.id || item._id) === productId);

    if (exists) {
      setCompareItems((prev) => prev.filter((item) => (item.id || item._id) !== productId));
      addToast(`Removed ${product.title || product.name} from Compare`, 'info');
    } else {
      if (compareItems.length >= 4) {
        addToast('You can compare a maximum of 4 items at once', 'warning');
        return;
      }
      setCompareItems((prev) => [...prev, product]);
      addToast(`Added ${product.title || product.name} to Compare list`, 'info');
    }
  };

  const isInCompare = (productId) => {
    return compareItems.some((item) => (item.id || item._id) === productId);
  };

  const clearCompare = () => setCompareItems([]);

  return (
    <CompareContext.Provider
      value={{
        compareItems,
        toggleCompare,
        isInCompare,
        clearCompare,
        totalItems: compareItems.length,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => useContext(CompareContext);
