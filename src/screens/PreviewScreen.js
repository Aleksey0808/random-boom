
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
} from 'react-native';
import * as Updates from "expo-updates";
import LoadingDots from "react-native-loading-dots";
import colors from '../helpers/colors';

const PreviewScreen = ({ navigation }) => {
  
  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View
      style={styles.backgroundImg}
    >
      <View style={styles.progressContainer}>
        <Image source={require('../../assets/welcome/img.png')} />
        <Text style={styles.text}>Spread positivity, one act at a time</Text>
        <LoadingDots 
          dots={3}
          colors={['#FB64B6', '#f957b0ff', '#F6339A']}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.background2,
  },
  progressContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: 24,
    color: '##E2E6EE',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: '#E2E6EE',
    marginBottom: 40,
  },
});

export default PreviewScreen;
