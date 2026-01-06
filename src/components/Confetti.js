import { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
  Image,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const COLORS = ['#fbbf24', '#ec4899', '#60a5fa', '#34d399'];

const Confetti = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generated = [];

    for (let i = 0; i < 50; i++) {
      generated.push({
        id: i,
        x: Math.random() * width,
        size: Math.random() * 8 + 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        type: Math.random() > 0.6 ? 'heart' : 'circle',
        rotation: Math.random() * 360,
        animY: new Animated.Value(-20),
        animX: new Animated.Value(0),
        rotate: new Animated.Value(0),
        opacity: new Animated.Value(1),
      });
    }

    setParticles(generated);

    generated.forEach(p => {
      Animated.parallel([
        Animated.timing(p.animY, {
          toValue: height + 40,
          duration: 2000 + Math.random() * 1000,
          useNativeDriver: true,
        }),
        Animated.timing(p.animX, {
          toValue: (Math.random() - 0.5) * 120,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(p.rotate, {
          toValue: p.rotation + (Math.random() - 0.5) * 720,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(p.opacity, {
          toValue: 0,
          duration: 2200,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, []);

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map(p => {
        const rotate = p.rotate.interpolate({
          inputRange: [0, 360],
          outputRange: ['0deg', '360deg'],
        });

        return (
          <Animated.View
            key={p.id}
            style={[
              styles.particle,
              {
                left: p.x,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
                transform: [
                  { translateY: p.animY },
                  { translateX: p.animX },
                  { rotate },
                ],
              },
            ]}
          >
            {p.type === 'heart' ? (
              <Image
                source={require('../../assets/heart.png')}
                style={[
                  styles.heart,
                  {
                    tintColor: p.color,
                    width: p.size,
                    height: p.size,
                  },
                ]}
              />
            ) : (
              <View
                style={{
                  width: p.size,
                  height: p.size,
                  borderRadius: p.size / 2,
                  backgroundColor: p.color,
                }}
              />
            )}
          </Animated.View>
        );
      })}
    </View>
  );
};

export default Confetti;

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
  },

  particle: {
    position: 'absolute',
    top: 0,
  },

  heart: {
    resizeMode: 'contain',
  },
});

