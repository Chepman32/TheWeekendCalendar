import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import LottieView from 'lottie-react-native';

interface AnimatedSplashScreenProps {
  onAnimationComplete: () => void;
}

const AnimatedSplashScreen: React.FC<AnimatedSplashScreenProps> = ({ onAnimationComplete }) => {
  // Shared values for animations
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);
  const dot1Opacity = useSharedValue(0);
  const dot2Opacity = useSharedValue(0);
  const dot3Opacity = useSharedValue(0);

  // Animated styles
  const logoStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const taglineStyle = useAnimatedStyle(() => {
    return {
      opacity: taglineOpacity.value,
    };
  });

  const dot1Style = useAnimatedStyle(() => {
    return {
      opacity: dot1Opacity.value,
    };
  });

  const dot2Style = useAnimatedStyle(() => {
    return {
      opacity: dot2Opacity.value,
    };
  });

  const dot3Style = useAnimatedStyle(() => {
    return {
      opacity: dot3Opacity.value,
    };
  });

  // Start animations when component mounts
  useEffect(() => {
    // Logo animation
    scale.value = withSpring(1, { damping: 10, stiffness: 100 });
    opacity.value = withTiming(1, { duration: 500 });

    // Tagline animation after logo settles
    setTimeout(() => {
      taglineOpacity.value = withTiming(1, { duration: 500 });
    }, 800);

    // Dot loader animations with staggered timing
    setTimeout(() => {
      dot1Opacity.value = withTiming(1, { duration: 300 });
      setTimeout(() => {
        dot2Opacity.value = withTiming(1, { duration: 300 });
        setTimeout(() => {
          dot3Opacity.value = withTiming(1, { duration: 300 });
        }, 200);
      }, 200);
    }, 1500);

    // Complete animation after 3 seconds
    setTimeout(() => {
      runOnJS(onAnimationComplete)();
    }, 3000);
  }, [dot1Opacity, dot2Opacity, dot3Opacity, onAnimationComplete, opacity, scale, taglineOpacity]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Animated Logo Placeholder */}
      <Animated.View style={[styles.logoPlaceholder, logoStyle]}>
        <Text style={styles.logoText}>📅</Text>
      </Animated.View>
      
      {/* Confetti Animation */}
      <LottieView
        source={require('../assets/lottie/confetti.json')}
        autoPlay
        loop={false}
        style={styles.confetti}
      />
      
      {/* Animated Tagline */}
      <Animated.Text style={[styles.tagline, taglineStyle]}>
        Plan Your Long Weekends Like a Pro
      </Animated.Text>
      
      {/* Animated Loader Dots */}
      <View style={styles.loaderContainer}>
        <Animated.View style={[styles.loaderDot, dot1Style]} />
        <Animated.View style={[styles.loaderDot, dot2Style]} />
        <Animated.View style={[styles.loaderDot, dot3Style]} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  logoPlaceholder: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 60,
    color: 'white',
  },
  confetti: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginTop: 10,
    textAlign: 'center',
    marginHorizontal: 20,
    zIndex: 1,
  },
  loaderContainer: {
    flexDirection: 'row',
    marginTop: 30,
    zIndex: 1,
  },
  loaderDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginHorizontal: 4,
  },
});

export default AnimatedSplashScreen;