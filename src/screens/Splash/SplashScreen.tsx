
import React, { useEffect } from 'react';
import {
  View,
  Image,
  StatusBar,
  StyleSheet,
} from 'react-native';

type Props = {
  onFinish: () => void;
};

const SplashScreen: React.FC<Props> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
      />

      <Image
        source={require('../../../src/assets/images/punyakal-logo.jpeg')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: '90%',
    height: 350,
  },
});
