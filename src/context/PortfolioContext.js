import React, { createContext, useState, useEffect, useContext } from 'react';
import { portfolioData as initialPortfolioData } from '../portfolioData';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  return useContext(PortfolioContext);
};

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(() => {
    try {
      const savedData = localStorage.getItem('portfolioData');
      if (savedData) {
        return JSON.parse(savedData);
      }
    } catch (e) {
      console.error("Error reading portfolioData from localStorage", e);
    }
    return initialPortfolioData;
  });

  const portfolioDocRef = doc(db, 'portfolio', 'data');

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        const docSnap = await getDoc(portfolioDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setPortfolioData(data);
          localStorage.setItem('portfolioData', JSON.stringify(data));
        } else {
          await setDoc(portfolioDocRef, initialPortfolioData);
          setPortfolioData(initialPortfolioData);
        }
      } catch (error) {
        console.error("Error fetching portfolioData from Firestore", error);
      }
    };
    
    fetchPortfolioData();
  }, []);

  const updatePortfolioData = async (newData) => {
    setPortfolioData(newData);
    try {
      localStorage.setItem('portfolioData', JSON.stringify(newData));
      await setDoc(portfolioDocRef, newData);
    } catch (error) {
      console.error("Error updating portfolioData in Firestore", error);
    }
  };

  return (
    <PortfolioContext.Provider value={{ portfolioData, updatePortfolioData }}>
      {children}
    </PortfolioContext.Provider>
  );
};

