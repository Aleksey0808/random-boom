import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Image,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../helpers/colors';

import { useGame } from '../context/GameContext';
import iconMap from '../helpers/iconMap';

const HistoryScreen = () => {
  const {
    completedActions,
    favorites,
    toggleFavorite,
  } = useGame();

  const [filter, setFilter] = useState('all');

  /* ================= HELPERS ================= */

  const formatDate = dateString => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );

    if (diffHours < 24) return 'Today';
    if (diffHours < 48) return 'Yesterday';

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const filteredActions =
    filter === 'favorites'
      ? completedActions.filter(a => favorites.includes(a.id))
      : completedActions;

  const handleShare = () => {
    Share.share({
      message: `I've completed ${completedActions.length} acts of kindness 💝\nJoin me in spreading positivity!`,
    });
  };

  /* ================= RENDER ================= */

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Kindness Journey</Text>
        <Text style={styles.subtitle}>
          {completedActions.length} acts completed
        </Text>
      </View>

      {/* FILTERS */}
      <View style={styles.filtersRow}>
        <View style={styles.filters}>
          <TouchableOpacity
            style={[
              styles.filterBtn,
              filter === 'all' && styles.filterActivePink,
            ]}
            onPress={() => setFilter('all')}
          >
            <Text
              style={[
                styles.filterText,
                filter === 'all' && styles.filterTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterBtn,
              filter === 'favorites' && styles.filterActiveYellow,
            ]}
            onPress={() => setFilter('favorites')}
          >
            <Image
              source={require('../../assets/icons/favorite.png')}
              style={styles.filterIcon}
            />
            <Text
              style={[
                styles.filterText,
                filter === 'favorites' && styles.filterTextActive,
              ]}
            >
              Favorites
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
          <Image
            source={require('../../assets/icons/share2.png')}
            style={styles.shareIcon}
          />
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <View style={styles.list}>
        {filteredActions.length === 0 ? (
          <View style={styles.empty}>
            <Image
              source={require('../../assets/empty.png')}
              style={styles.emptyIcon}
            />
            <Text style={styles.emptyText}>
              {filter === 'favorites'
                ? 'No favorites yet. Star your favorite actions!'
                : 'Start your kindness journey today!'}
            </Text>
          </View>
        ) : (
          filteredActions.map((action, index) => (
            <HistoryItem
              key={action.id}
              action={action}
              index={index}
              isFavorite={favorites.includes(action.id)}
              onToggle={() => toggleFavorite(action.id)}
              formatDate={formatDate}
            />
          ))
        )}
      </View>
    </SafeAreaView>
  );
};

/* ================= ITEM ================= */

const HistoryItem = ({ action, index, isFavorite, onToggle, formatDate }) => {
  const slide = useRef(new Animated.Value(-20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slide, {
        toValue: 0,
        duration: 300,
        delay: index * 50,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        delay: index * 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity,
          transform: [{ translateX: slide }],
        },
      ]}
    >
      <View style={styles.cardRow}>
        <View style={styles.iconCircle}>
          <Image
            source={iconMap[action.icon] || iconMap.heart}
            style={styles.icon}
          />
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.actionText}>{action.text}</Text>
          <View style={styles.meta}>
            <Text style={styles.date}>
              {formatDate(action.completedDate)}
            </Text>
            <Text style={styles.category}>
              #{action.category}
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={onToggle}>
          <Image
            source={isFavorite ? require('../../assets/icons/star2Active.png') : require('../../assets/icons/star2.png')}
            style={[
              styles.favoriteIcon,
              isFavorite && styles.favoriteActive,
            ]}
          />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background2
  },

  header: {
    marginBottom: 20,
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

  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },

  filters: {
    flexDirection: 'row',
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 4,
  },

  filterBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },

  filterText: {
    color: '#6B7280',
    fontWeight: '500',
  },

  filterTextActive: {
    color: '#fff',
  },

  filterActivePink: {
    backgroundColor: colors.background2,
  },

  filterActiveYellow: {
    backgroundColor: '#FACC15',
  },

  filterIcon: {
  },

  shareBtn: {
    padding: 14,
    borderRadius: 30,
  },

  shareIcon: {

  },

  list: {
    gap: 12,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
  },

  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },

  iconCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    resizeMode: 'contain',
  },

  cardContent: {
    flex: 1,
  },

  actionText: {
    color: '#1F2937',
    marginBottom: 8,
  },

  meta: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },

  date: {
    fontSize: 12,
    color: '#9CA3AF',
  },

  category: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    color: '#4B5563',
  },

  favoriteIcon: {
    // tintColor: '#D1D5DB',
  },

  favoriteActive: {
    // tintColor: '#FACC15',
  },

  empty: {
    alignItems: 'center',
    paddingVertical: 60,
  },

  emptyIcon: {
    marginBottom: 16,
  },

  emptyText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16
  },
});

