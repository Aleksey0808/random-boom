import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  scheduleDailyReminder,
  cancelAllReminders,
} from '../helpers/notifeeNotifications';

const SettingsContext = createContext(null);

const DEFAULT_SETTINGS = {
  remindersEnabled: false,
  reminderTime: '09:00',
  allowRepeats: true,
  confettiEnabled: true,
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  /* ================= LOAD ================= */

  useEffect(() => {
    const load = async () => {
      const raw = await AsyncStorage.getItem('appSettings');
      if (raw) {
        setSettings(prev => ({
          ...prev,
          ...JSON.parse(raw),
        }));
      }
      setIsLoaded(true);
    };

    load();
  }, []);

  /* ================= SAVE ================= */

  const save = updater => {
    setSettings(prev => {
      const next =
        typeof updater === 'function' ? updater(prev) : updater;

      AsyncStorage.setItem('appSettings', JSON.stringify(next));
      return next;
    });
  };

  /* ================= NOTIFICATIONS ================= */

  useEffect(() => {
    if (!isLoaded) return;

    const sync = async () => {
      if (settings.remindersEnabled) {
        await scheduleDailyReminder(settings.reminderTime);
      } else {
        await cancelAllReminders();
      }
    };

    sync();
  }, [settings.remindersEnabled, settings.reminderTime, isLoaded]);

  /* ================= ACTIONS ================= */

  const toggleReminders = () => {
    save(prev => ({
      ...prev,
      remindersEnabled: !prev.remindersEnabled,
    }));
  };

  const toggleRepeats = () =>
    save(prev => ({
      ...prev,
      allowRepeats: !prev.allowRepeats,
    }));

  const toggleConfetti = () =>
    save(prev => ({
      ...prev,
      confettiEnabled: !prev.confettiEnabled,
    }));

  const setReminderTime = time =>
    save(prev => ({
      ...prev,
      reminderTime: time,
    }));

  /* ================= PROVIDER ================= */

  return (
    <SettingsContext.Provider
      value={{
        remindersEnabled: settings.remindersEnabled,
        reminderTime: settings.reminderTime,
        allowRepeats: settings.allowRepeats,
        confettiEnabled: settings.confettiEnabled,

        toggleReminders,
        toggleRepeats,
        toggleConfetti,
        setReminderTime,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }
  return ctx;
};
