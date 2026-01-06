import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Switch,
  Alert,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import icons from '../helpers/icons';
import PrivacyPolicy from '../components/PrivacyPolicy';
import { useSettings } from '../context/SettingsContext';
import { useGame } from '../context/GameContext';
import colors from '../helpers/colors';

const SettingCard = ({ icon, title, subtitle, children, danger }) => (
  <View style={styles.card}>
    <View style={styles.cardLeft}>
      <Image source={icon} style={styles.cardIcon} />
      <View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>
    </View>

    {danger ? <View>{children}</View> : <View>{children}</View>}
  </View>
);

const LegalItem = ({ icon, title, subtitle, onPress }) => (
  <TouchableOpacity style={styles.legal} onPress={onPress}>
    <View style={styles.cardLeft}>
      <Image source={icon} style={styles.cardIcon} />
      <View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>
    </View>
    <Image source={icons.chevron} style={styles.chevron} />
  </TouchableOpacity>
);

const SettingsScreen = () => {
  const {
    remindersEnabled,
    reminderTime,
    allowRepeats,
    confettiEnabled,
    toggleReminders,
    toggleRepeats,
    toggleConfetti,
  } = useSettings();
  const { resetAllProgress } = useGame();

  // console.log('remindersEnabled', remindersEnabled)

  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const clearHistory = () => {
    Alert.alert(
      'Clear history?',
      'All completed actions will be removed.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            resetAllProgress()
            Alert.alert('History cleared');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
      >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize your experience</Text>
      </View>

      {/* REMINDERS */}
      <SettingCard
        icon={icons.bell}
        title="Daily Reminders"
        subtitle="Get notified to spread kindness"
      >
        <Switch value={remindersEnabled} onValueChange={toggleReminders} />
      </SettingCard>

      {remindersEnabled && (
        <View style={styles.timeRow}>
          <Image source={require('../../assets/settings/clock.png')} style={styles.smallIcon} />
          <Text style={styles.timeText}>{reminderTime}</Text>
        </View>
      )}

      {/* REPEATS */}
      <SettingCard
        icon={icons.refresh}
        title="Allow Repeating Actions"
        subtitle="Show actions you've done before"
      >
        <Switch value={allowRepeats} onValueChange={toggleRepeats} />
      </SettingCard>

      {/* CONFETTI */}
      <SettingCard
        icon={icons.sparkles}
        title="Confetti Animations"
        subtitle="Celebrate completed actions"
      >
        <Switch value={confettiEnabled} onValueChange={toggleConfetti} />
      </SettingCard>

      {/* CLEAR */}
      <SettingCard
        icon={icons.warning}
        title="Clear History"
        subtitle="Remove all completed actions"
        danger
      >
        <TouchableOpacity onPress={clearHistory}>
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </SettingCard>

      {/* ABOUT */}
      {/* <View style={styles.about}>
        <Image source={icons.info} style={styles.aboutIcon} />
        <Text style={styles.aboutTitle}>About Random Kindness</Text>
        <Text style={styles.aboutText}>Version 1.0.0</Text>
        <Text style={styles.aboutText}>
          One small act can change someone's day.
        </Text>
      </View> */}

      {/* LEGAL */}
      <LegalItem
        icon={icons.shield}
        title='Privacy Policy'
        subtitle='How we handle your data'
        onPress={() => setShowPrivacyPolicy(true)}
      />

      {showPrivacyPolicy && (
        <PrivacyPolicy onClose={() => setShowPrivacyPolicy(false)} />
      )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background2
  },

  header: {
    marginBottom: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },

  subtitle: {
    color: '#fff',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cardLeft: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },

  cardIcon: {

    resizeMode: 'contain',
  },

  cardTitle: {
    color: '#1F2937',
    fontWeight: '600',
  },

  cardSubtitle: {
    color: '#6B7280',
    fontSize: 12,
  },

  clearText: {
    color: '#DC2626',
    fontWeight: '600',
  },

  about: {
    backgroundColor: '#FDF2F8',
    borderRadius: 20,
    padding: 16,
    marginVertical: 16,
  },

  aboutIcon: {
    width: 20,
    height: 20,
    marginBottom: 8,
  },

  aboutTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },

  aboutText: {
    color: '#6B7280',
    fontSize: 12,
  },

  legal: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  chevron: {
    tintColor: '#9CA3AF',
  },

  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },

  smallIcon: {

  },

  timeText: {
    color: '#fff',
  },
});
