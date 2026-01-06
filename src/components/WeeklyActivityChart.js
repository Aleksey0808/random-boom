import { useMemo, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Image,
} from 'react-native';
import colors from '../helpers/colors';

const calendarIcon = require('../../assets/icons/calendar.png');
const trendUpIcon = require('../../assets/icons/trendUpIcon.png');
const trendDownIcon = require('../../assets/icons/trendDownIcon.png');
const minusIcon = require('../../assets/icons/minus.png');

const WeeklyActivityChart = ({ completedActions, compact = false }) => {
  const weeklyData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      date.setHours(0, 0, 0, 0);

      const count = completedActions.filter(a => {
        const d = new Date(a.completedDate);
        d.setHours(0, 0, 0, 0);
        return d.getTime() === date.getTime();
      }).length;

      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        count,
        isToday: i === 6,
      };
    });

    const maxCount = Math.max(...last7Days.map(d => d.count), 1);
    const totalWeek = last7Days.reduce((s, d) => s + d.count, 0);

    const previousWeekTotal = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (13 - i));
      date.setHours(0, 0, 0, 0);

      return completedActions.filter(a => {
        const d = new Date(a.completedDate);
        d.setHours(0, 0, 0, 0);
        return d.getTime() === date.getTime();
      }).length;
    }).reduce((s, c) => s + c, 0);

    const weeklyChange =
      previousWeekTotal > 0
        ? Math.round(((totalWeek - previousWeekTotal) / previousWeekTotal) * 100)
        : totalWeek > 0
        ? 100
        : 0;

    const averagePerDay = (totalWeek / 7).toFixed(1);
    const bestDay = last7Days.reduce((b, d) =>
      d.count > b.count ? d : b
    );

    return {
      last7Days,
      maxCount,
      totalWeek,
      weeklyChange,
      averagePerDay,
      bestDay,
    };
  }, [completedActions]);

  const barsAnim = weeklyData.last7Days.map(
    () => useRef(new Animated.Value(0)).current
  );

  useEffect(() => {
    barsAnim.forEach((anim, i) => {
      Animated.timing(anim, {
        toValue: 1,
        duration: 600,
        delay: i * 100,
        useNativeDriver: false,
      }).start();
    });
  }, []);

  const getTrendIcon = () => {
    if (weeklyData.weeklyChange > 0) return trendUpIcon;
    if (weeklyData.weeklyChange < 0) return trendDownIcon;
    return minusIcon;
  };

  const getTrendColor = () => {
    if (weeklyData.weeklyChange > 0) return '#16A34A';
    if (weeklyData.weeklyChange < 0) return '#DC2626';
    return '#9CA3AF';
  };

  return (
    <View style={[styles.container, compact && styles.compact]}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image source={calendarIcon} style={styles.icon} />
          <Text style={styles.headerTitle}>
            {compact ? 'This Week' : 'Weekly Activity'}
          </Text>
        </View>

        <View style={styles.headerRight}>
          <Text style={styles.total}>{weeklyData.totalWeek}</Text>
          <Text style={styles.acts}>acts</Text>
        </View>
      </View>

      {/* STATS */}
      {!compact && (
        <View style={styles.stats}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Average/day</Text>
            <Text style={styles.statValue}>
              {weeklyData.averagePerDay}
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Best day</Text>
            <Text style={styles.statValue}>
              {weeklyData.bestDay.day}
            </Text>
          </View>

          <View
            style={[
              styles.statBox,
              {
                backgroundColor:
                  weeklyData.weeklyChange >= 0
                    ? '#DCFCE7'
                    : '#FEE2E2',
              },
            ]}
          >
            <Text style={styles.statLabel}>vs last week</Text>
            <View style={styles.trend}>
              <Image
                source={getTrendIcon()}
                style={[
                  styles.trendIcon,
                  { tintColor: getTrendColor() },
                ]}
              />
              <Text
                style={[
                  styles.statValue,
                  { color: getTrendColor() },
                ]}
              >
                {weeklyData.weeklyChange > 0 ? '+' : ''}
                {weeklyData.weeklyChange}%
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* CHART */}
      <View
        style={[
          styles.chart,
          { height: compact ? 130 : 150 },
        ]}
      >
        {weeklyData.last7Days.map((day, i) => {
          const height = barsAnim[i].interpolate({
            inputRange: [0, 1],
            outputRange: [
              6,
              (day.count / weeklyData.maxCount) * 100 + 6,
            ],
          });

          return (
            <View key={day.day} style={styles.barWrapper}>
              {day.count > 0 && (
                <Text
                  style={[
                    styles.count,
                    day.isToday && styles.todayText,
                  ]}
                >
                  {day.count}
                </Text>
              )}

              <Animated.View
                style={[
                  styles.bar,
                  {
                    height,
                    backgroundColor: day.isToday
                      ? colors.button2
                      : day.count > 0
                      ? '#60A5FA'
                      : '#E5E7EB',
                  },
                ]}
              />

              <Text
                style={[
                  styles.day,
                  day.isToday && styles.todayText,
                ]}
              >
                {day.day}
              </Text>

              {day.isToday && <View style={styles.dot} />}
            </View>
          );
        })}
      </View>

      {/* COMPACT TREND */}
      {compact && weeklyData.weeklyChange !== 0 && (
        <View style={styles.compactTrend}>
          <Image
            source={getTrendIcon()}
            style={[
              styles.trendIconSmall,
              { tintColor: getTrendColor() },
            ]}
          />
          <Text
            style={[
              styles.compactText,
              { color: getTrendColor() },
            ]}
          >
            {weeklyData.weeklyChange > 0 ? '+' : ''}
            {weeklyData.weeklyChange}% vs last week
          </Text>
        </View>
      )}
    </View>
  );
};

export default WeeklyActivityChart;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    zIndex: 999
  },

  compact: {
    padding: 12,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  icon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },

  headerRight: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },

  total: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },

  acts: {
    fontSize: 12,
    color: '#6B7280',
  },

  stats: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },

  statBox: {
    flex: 1,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 10,
  },

  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 4,
  },

  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },

  trend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  trendIcon: {
    width: 14,
    height: 14,
  },

  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },

  barWrapper: {
    flex: 1,
    alignItems: 'center',
  },

  bar: {
    width: '100%',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },

  count: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
    color: '#2563EB',
  },

  day: {
    marginTop: 6,
    fontSize: 11,
    color: '#6B7280',
  },

  todayText: {
    color: colors.button2, 
  },

  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.button2,
    marginTop: 4,
  },

  compactTrend: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    marginTop: 12,
  },

  compactText: {
    fontSize: 11,
  },

  trendIconSmall: {
    width: 12,
    height: 12,
  },
});

