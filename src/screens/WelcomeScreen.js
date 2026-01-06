import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../helpers/colors';

const { width } = Dimensions.get('window');

const slides = [
  {
    icon: require('../../assets/welcome/img1.png'),
    title: 'One small act can change someone\'s day',
    description: 'Every gesture of kindness creates ripples of positivity in the world',
    color: 'pink',
    animation: 'hearts',
  },
  {
    icon: require('../../assets/welcome/img2.png'),
    title: 'Get a new kindness challenge every day',
    description: 'Discover meaningful ways to spread joy and make a difference',
    color: 'yellow',
    animation: 'gift',
  },
  {
    icon: require('../../assets/welcome/img3.png'),
    title: 'Track your positivity growth',
    description: 'Watch your impact grow as you complete each act of kindness',
    color: 'mint',
    animation: 'grow',
  },
];

const WelcomeScreen = ({ navigation }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const translateX = useRef(new Animated.Value(width)).current;

  const animateSlide = () => {
    translateX.setValue(width);
    Animated.timing(translateX, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    animateSlide();
  }, []);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
      animateSlide();
    } else {
      navigation.navigate('Home');
    }
  };

  const slide = slides[currentSlide];
  // console.log('slide', slide)
  // console.log('currentSlide', currentSlide)

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.slide,
            { transform: [{ translateX }] },
          ]}
        >
          <View
            style={styles.iconWrapper}
          >
            <Image source={slide.icon} />
          </View>

          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.description}>{slide.description}</Text>
        </Animated.View>
      </View>

      <View style={styles.dots}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentSlide && styles.activeDot,
            ]}
          />
        ))}
      </View>

      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleNext}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            {currentSlide < slides.length - 1 ? 'Next' : 'Get Started'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background2,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },

  slide: {
    alignItems: 'center',
  },

  iconWrapper: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },

  pink: {
    backgroundColor: '#F9A8D4',
  },
  yellow: {
    backgroundColor: '#FCD34D',
  },
  mint: {
    backgroundColor: '#6EE7B7',
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
    color: '#FFFFFF',
  },

  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#FFFFFF',
    maxWidth: 280,
  },

  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FB64B6',
    marginHorizontal: 4,
  },

  activeDot: {
    width: 24,
    backgroundColor: '#F472B6',
  },

  buttonWrapper: {
    paddingHorizontal: 32,
    paddingBottom: 40,
  },

  button: {
    backgroundColor: colors.button2,
    borderRadius: 30,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});



