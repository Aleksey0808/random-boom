import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [completedActions, setCompletedActions] = useState([]);
  const [currentAction, setCurrentAction] = useState(null);
  const [actionCount, setActionCount] = useState(124);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const completed = await AsyncStorage.getItem('completedActions');
        const favs = await AsyncStorage.getItem('favorites');
        const count = await AsyncStorage.getItem('actionCount');

        if (completed) setCompletedActions(JSON.parse(completed));
        if (favs) setFavorites(JSON.parse(favs));
        if (count) setActionCount(Number(count));
      } catch (e) {
        console.log('Load error:', e);
      }
    };

    loadData();
  }, []);

  /* ================= SAVE ================= */

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(
          'completedActions',
          JSON.stringify(completedActions)
        );
        await AsyncStorage.setItem(
          'favorites',
          JSON.stringify(favorites)
        );
        await AsyncStorage.setItem(
          'actionCount',
          String(actionCount)
        );
      } catch (e) {
        console.log('Save error:', e);
      }
    };

    saveData();
  }, [completedActions, favorites, actionCount]);

  /* ================= ACTIONS ================= */

  const completeAction = action => {
    const completedAction = {
      ...action,
      completedDate: new Date().toISOString(),
      id: Date.now(),
    };

    setCompletedActions(prev => [completedAction, ...prev]);
  };

  const toggleFavorite = id => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(f => f !== id)
        : [...prev, id]
    );
  };

  const resetAllProgress = () => {
    setCompletedActions([]);
    setFavorites([]);
  };

  return (
    <GameContext.Provider
      value={{
        completedActions,
        currentAction,
        actionCount,
        favorites,

        setCurrentAction,
        setActionCount,

        completeAction,
        toggleFavorite,
        resetAllProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
