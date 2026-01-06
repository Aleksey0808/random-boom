import { useMemo, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Image,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useGame } from '../context/GameContext';
import WeeklyActivityChart from '../components/WeeklyActivityChart';
import icons from '../helpers/icons';
import colors from '../helpers/colors';

/* ================= BADGES ================= */

const BADGES = [
  { key: 'first', name: 'First Step', icon: 'star', color: '#FACC15', requirement: 1 },
  { key: 'starter', name: 'Kindness Starter', icon: 'heart', color: colors.button2, requirement: 5 },
  { key: 'soul', name: 'Generous Soul', icon: 'sparkles', color: '#60A5FA', requirement: 10 },
  { key: 'champion', name: 'Positivity Champion', icon: 'trophy', color: '#FBBF24', requirement: 25 },
  { key: 'streak', name: 'Week Streak', icon: 'flame', color: '#FB923C', requirement: 7, streak: true },
  { key: 'legend', name: 'Kindness Legend', icon: 'crown', color: '#A855F7', requirement: 50 },
];

const StatsScreen = () => {
  const { completedActions } = useGame();

  /* ================= STATS ================= */

  const stats = useMemo(() => {
    const total = completedActions.length;

    // streak
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let streak = 0;
    let check = new Date(today);

    for (let i = 0; i < 30; i++) {
      const hasAction = completedActions.some(a => {
        const d = new Date(a.completedDate);
        d.setHours(0, 0, 0, 0);
        return d.getTime() === check.getTime();
      });

      if (hasAction) {
        streak++;
        check.setDate(check.getDate() - 1);
      } else if (i > 0) break;
      else check.setDate(check.getDate() - 1);
    }

    // categories
    const categories = {};
    completedActions.forEach(a => {
      categories[a.category] = (categories[a.category] || 0) + 1;
    });

    return { total, streak, categories };
  }, [completedActions]);

  /* ================= ANIMATIONS ================= */

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: Math.min((stats.streak / 30) * 100, 100),
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [stats.streak]);

  const circumference = 2 * Math.PI * 56;

  const strokeDashoffset = progress.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  /* ================= RENDER ================= */

  const StatCard = ({ icon, value, label, color }) => (
    <View style={styles.statCard}>
      <Image source={icon} style={styles.statIcon} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const Badge = ({ badge, unlocked, index }) => {
    const scale = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(scale, {
        toValue: 1,
        duration: 300,
        delay: index * 60,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <Animated.View style={{ transform: [{ scale }]}}>
        <View
          style={[
            styles.badgeCircle,
    
          ]}
        >
          <View style={{backgroundColor: unlocked ? badge.color : '#E5E7EB', borderRadius: 60}}>
            <Image
              source={icons[badge.icon]}
              style={styles.badgeIcon}
            />
          </View>
        </View>
        <Text
          style={[
            styles.badgeText,
            !unlocked && { color: '#9CA3AF' },
          ]}
        >
          {badge.name}
        </Text>
        {!unlocked && (
          <Text style={styles.badgeReq}>{badge.requirement} acts</Text>
        )}
      </Animated.View>
    );
  };

  const CategoryBar = ({ category, count, total }) => {
    const width = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(width, {
        toValue: (count / total) * 100,
        duration: 600,
        useNativeDriver: false,
      }).start();
    }, []);

    return (
      <View style={styles.categoryRow}>
        <View style={styles.categoryHeader}>
          <Text style={styles.categoryName}>#{category}</Text>
          <Text style={styles.categoryCount}>{count}</Text>
        </View>
        <View style={styles.categoryTrack}>
          <Animated.View
            style={[
              styles.categoryFill,
              { width: `${(count / total) * 100}%` },
            ]}
          />
        </View>
      </View>
    );
  };


  return (
    <SafeAreaView style={styles.container}>
    <ScrollView 
      style={{flex: 1}}
      contentContainerStyle={styles.scrollWrapper}
      showsVerticalScrollIndicator={false}
      >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Impact</Text>
        <Text style={styles.subtitle}>Track your journey of kindness</Text>
      </View>

      {/* STREAK */}
      <View style={styles.streakCard}>
        <View style={styles.streakRow}>
          <View>
            <Text style={styles.streakLabel}>Current Streak</Text>
            <Text style={styles.streakValue}>
              {stats.streak} <Text style={styles.streakDays}>days</Text>
            </Text>
          </View>
          <View style={styles.flameCircle}>
            <Image source={require('../../assets/stats/flameIcon.png')} style={styles.flameIcon} />
          </View>
        </View>

        {/* PROGRESS */}
        <View style={styles.progressWrap}>
          <View style={styles.progressCircle}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  height: progress.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {Math.round((stats.streak / 30) * 100)}%
          </Text>
          <Text style={styles.progressSub}>of 30-day goal</Text>
        </View>
      </View>

      {/* QUICK STATS */}
      <View style={styles.quickStats}>
        <StatCard
          icon={require('../../assets/stats/trophyIcon.png')}
          value={stats.total}
          label="Total Acts"
          color="#FACC15"
        />
        <StatCard
          icon={require('../../assets/stats/trendIcon.png')}
          value={completedActions.slice(0, 7).length}
          label="This Week"
          color="#60A5FA"
        />
      </View>

      {/* CHART */}
      <View style={{ backgroundColor: '#fff', borderRadius: 16, }}>
        <WeeklyActivityChart completedActions={completedActions} />
        <View style={{flexDirection: 'row', alignItems: 'center', width: '100%', justifyContent: 'space-between', paddingHorizontal: 20,  paddingBottom: 20}}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 2}}>
            <Image source={require('../../assets/stats/info1.png')} />
            <Text style={{color: '#4A5565', fontSize: 12}}>Past days</Text>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 2}}>
            <Image source={require('../../assets/stats/info2.png')} />
            <Text style={{color: '#4A5565', fontSize: 12}}>Today</Text>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 2}}>
            <Image source={require('../../assets/stats/info3.png')} />
            <Text style={{color: '#4A5565', fontSize: 12}}>No activity</Text>
          </View>
        </View>
      </View>

      {/* BADGES */}
      <View style={styles.badgesCard}>
        <Text style={styles.sectionTitle}>Achievements</Text>

        <View style={styles.badgesGrid}>
          {BADGES.map((b, i) => {
            const unlocked = b.streak
              ? stats.streak >= b.requirement
              : stats.total >= b.requirement;

            return (
              <Badge
                key={b.key}
                badge={b}
                unlocked={unlocked}
                index={i}
              />
            );
          })}
        </View>
      </View>

      {/* CATEGORIES */}
      {Object.keys(stats.categories).length > 0 && (
        <View style={styles.categoriesCard}>
          <Text style={styles.sectionTitle}>Most Frequent Categories</Text>

          {Object.entries(stats.categories)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([cat, count]) => (
              <CategoryBar
                key={cat}
                category={cat}
                count={count}
                total={stats.total}
              />
            ))}
        </View>
      )}
    </ScrollView>
    </SafeAreaView>
  );
};

export default StatsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background2
  },
  scrollWrapper: {
    paddingBottom: 80,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
  },

  subtitle: {
    color: '#fff',
  },

  streakCard: {
    backgroundColor: colors.button2, 
    borderRadius: 28,
    padding: 24,
    marginBottom: 20,
  },

  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  streakLabel: {
    color: '#FBCFE8',
  },

  streakValue: {
    fontSize: 36,
    fontWeight: '700',
    color: '#fff',
  },

  streakDays: {
    fontSize: 18,
    fontWeight: '400',
  },

  flameCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  flameIcon: {
  },

  progressWrap: {
    alignItems: 'center',
  },

  progressCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: 'rgba(255,255,255,0.3)',
    overflow: 'hidden',
  },

  progressFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
  },

  progressText: {
    color: '#fff',
    fontSize: 20,
    marginTop: 8,
  },

  progressSub: {
    color: '#FBCFE8',
    fontSize: 12,
  },

  quickStats: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
  },

  statIcon: {
    width: 28,
    height: 28,
    marginBottom: 8,
  },

  statValue: {
    fontSize: 22,
    fontWeight: '700',
  },

  statLabel: {
    color: '#6B7280',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'left'
  },

  badgesCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    marginTop: 20,
    alignItems: 'flex-start',
    justifyContent:'center'
  },

  badgesGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 0,
  },

  badgeCircle: {
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    height: 80,
    width: 100,
  },

  badgeIcon: {
    height: 54,
    width: 54,
    resizeMode: 'contain'
  },

  badgeText: {
    fontSize: 10,
    textAlign: 'center',
  },

  badgeReq: {
    fontSize: 10,
    color: '#9CA3AF',
    textAlign: 'center',
  },

  categoriesCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginTop: 20,
  },

  categoryRow: {
    marginBottom: 12,
  },

  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  categoryName: {
    color: '#6B7280',
  },

  categoryCount: {
    color: '#1F2937',
  },

  categoryTrack: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginTop: 6,
  },

  categoryFill: {
    height: '100%',
    backgroundColor: colors.button2,
    borderRadius: 3,
  },
  
  /* ================= STAT CARD ================= */

statCard: {
  flex: 1,
  backgroundColor: '#FFFFFF',
  borderRadius: 20,
  padding: 16,
  alignItems: 'flex-start',
},

statIcon: {
  width: 28,
  height: 28,
  resizeMode: 'contain',
  marginBottom: 10,
},

statValue: {
  fontSize: 22,
  fontWeight: '700',
  color: '#1F2937',
  marginBottom: 4,
},

statLabel: {
  fontSize: 13,
  color: '#6B7280',
},

/* ================= BADGES ================= */

// badgesGrid: {
//   flexDirection: 'row',
//   flexWrap: 'wrap',
//   justifyContent: 'space-between',
// },

// badgeWrapper: {
//   width: '30%',
//   alignItems: 'center',
//   marginBottom: 16,
// },

// badgeCircle: {
//   width: 64,
//   height: 64,
//   borderRadius: 32,
//   justifyContent: 'center',
//   alignItems: 'center',
//   marginBottom: 6,
// },

// badgeIcon: {
//   resizeMode: 'contain',
// },

// badgeText: {
//   fontSize: 11,
//   textAlign: 'center',
//   color: '#374151',
// },

// badgeReq: {
//   fontSize: 10,
//   textAlign: 'center',
//   color: '#9CA3AF',
//   marginTop: 2,
// },

/* ================= CATEGORY BAR ================= */

categoryRow: {
  marginBottom: 14,
},

categoryHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 6,
},

categoryName: {
  fontSize: 13,
  color: '#6B7280',
},

categoryCount: {
  fontSize: 13,
  fontWeight: '600',
  color: '#1F2937',
},

categoryTrack: {
  height: 8,
  backgroundColor: '#E5E7EB',
  borderRadius: 4,
  overflow: 'hidden',
},

categoryFill: {
  height: '100%',
  backgroundColor: colors.button2,
  borderRadius: 4,
},

});
