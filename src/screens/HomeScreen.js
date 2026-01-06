import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Image,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useGame } from '../context/GameContext';
import { useSettings } from '../context/SettingsContext';

import Confetti from '../components/Confetti';
import WeeklyActivityChart from '../components/WeeklyActivityChart';
import iconMap from '../helpers/iconMap';
import colors from '../helpers/colors';

const kindnessActions = [
  { text: 'Give someone a sincere compliment', icon: 'heart', category: 'words' },
  { text: 'Hold the door open for a stranger', icon: 'door', category: 'actions' },
  { text: 'Donate clothes', icon: 'shirt', category: 'giving' },
  { text: 'Leave a kind note', icon: 'book', category: 'surprise' },
  { text: 'Water plants', icon: 'droplet', category: 'actions' },
  { text: 'Send a thank you message', icon: 'mail', category: 'words' },
  { text: 'Share your umbrella', icon: 'umbrella', category: 'actions' },
  { text: 'Leave a positive review', icon: 'star', category: 'words' },
  { text: 'Pick up litter', icon: 'leaf', category: 'environment' },
  { text: 'Call a family member', icon: 'phone', category: 'connection' },
  { text: 'Help with groceries', icon: 'cart', category: 'actions' },
  { text: 'Smile at strangers', icon: 'smile', category: 'actions' },
  { text: 'Volunteer your time', icon: 'hands', category: 'giving' },
  { text: 'Share an inspiring quote', icon: 'share', category: 'words' },
  { text: 'Compliment a coworker', icon: 'briefcase', category: 'words' },
  { text: 'Teach someone something', icon: 'graduation', category: 'connection' },
  { text: 'Inspire someone with your energy', icon: 'sparkles', category: 'connection' },
];

const HomeScreen = () => {
  const {
    completedActions,
    currentAction,
    actionCount,
    setCurrentAction,
    setActionCount,
    completeAction,
  } = useGame();

  const { allowRepeats, confettiEnabled, } = useSettings();
  // console.log('completedActions', completedActions)

  const completedTexts = completedActions.map(action => action.text);

  const notCompletedActions = kindnessActions.filter(
    action => !completedTexts.includes(action.text)
  );

  console.log('completedActions', completedActions)

  const [isFlipping, setIsFlipping] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectDate, setSelectDate] = useState(kindnessActions);

  /* ================= ANIMATIONS ================= */

  const flipAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(1)).current;
  const iconPulse = useRef(new Animated.Value(1)).current;

  /* ================= INIT ================= */

  useEffect(() => {
    if (allowRepeats) {
      setSelectDate(notCompletedActions);
    } else {
      setSelectDate(kindnessActions);
    }
  }, [allowRepeats]);

  useEffect(() => {
    if (!currentAction) {
      setCurrentAction(
        kindnessActions[Math.floor(Math.random() * kindnessActions.length)]
      );
    }
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1.3,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(iconPulse, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(iconPulse, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  /* ================= ACTIONS ================= */

  const generateNewAction = () => {
    if (isFlipping) return;

    setIsFlipping(true);
    setActionCount(actionCount + 1);

    Animated.timing(flipAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setCurrentAction(
        kindnessActions[Math.floor(Math.random() * kindnessActions.length)]
      );
      flipAnim.setValue(0);
      setIsFlipping(false);
    });
  };

  const handleComplete = () => {
    if (!currentAction) return;

    completeAction(currentAction);
    setShowConfetti(true);

    setTimeout(() => {
      setShowConfetti(false);
      generateNewAction();
    }, 2500);
  };

  if (!currentAction) return null;

  const rotateY = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '90deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
      >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Daily Kindness</Text>
        <Text style={styles.subtitle}>Act #{actionCount}</Text>
      </View>

      <WeeklyActivityChart completedActions={completedActions} compact />

      {/* CARD */}
      <View style={styles.cardWrapper}>
        <Animated.View
          style={[
            styles.glow,
            { transform: [{ scale: glowAnim }] },
          ]}
        />

        <Animated.View
          style={[
            styles.card,
            { transform: [{ rotateY }] },
          ]}
        >
          <Animated.View style={{ transform: [{ scale: iconPulse }] }}>
            <View style={styles.iconCircle}>
              <Image
                source={iconMap[currentAction.icon]}
                style={styles.icon}
              />
            </View>
          </Animated.View>

          <Text style={styles.actionText}>{currentAction.text}</Text>

          <View style={styles.category}>
            <Text style={styles.categoryText}>
              #{currentAction.category}
            </Text>
          </View>
        </Animated.View>
      </View>
        </ScrollView>
      {/* BUTTONS */}
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleComplete}>
          <Text style={styles.primaryText}>✓ Mark as Completed</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={generateNewAction}
          disabled={isFlipping}
        >
          <Text style={styles.secondaryText}>↻ Generate New Action</Text>
        </TouchableOpacity>
      </View>
      
      {showConfetti && confettiEnabled && <Confetti />}
      
    </SafeAreaView>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background2
  },

  header: {
    alignItems: 'center',
    marginBottom: 16,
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

  cardWrapper: {
    marginTop: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  glow: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: colors.efect2,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 32,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    elevation: 12,
    zIndex: 999
  },

  iconCircle: {
    borderRadius: 40,
    backgroundColor: '#FCE7F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },

  icon: {
    resizeMode: 'contain',
  },

  actionText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#1F2937',
    marginBottom: 16,
  },

  category: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: '#EFF6FF',
    borderRadius: 20,
  },

  categoryText: {
    fontSize: 12,
    color: '#374151',
  },

  buttons: {
    marginTop: 'auto',
    marginBottom: 80,
    gap: 12,
  },

  primaryBtn: {
    backgroundColor: colors.button2,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },

  primaryText: {
    color: '#fff',
    fontWeight: '600',
  },

  secondaryBtn: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  secondaryText: {
    color: '#374151',
  },
});

