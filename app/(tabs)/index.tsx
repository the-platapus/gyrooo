import { Gyroscope } from 'expo-sensors';
import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    // Subscribe to Expo Gyroscope
    const subscription = Gyroscope.addListener(({ x, y, z }) => {
      // Use withSpring for smooth motion
      translateY.value = withSpring(translateY.value + y * 200);
      translateX.value = withSpring(translateX.value + x * 200);
    });

    Gyroscope.setUpdateInterval(0); // Update every 0ms

    return () => subscription.remove();
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateX.value },
      { translateX: translateY.value },
    ],
  }));

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.stepContainer, animatedStyle]}>
        <Text style={styles.text}>ye</Text>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#000',
  },
  stepContainer: {
    padding: 20,
    // borderRadius: 12,
    // backgroundColor: '#1e1e1e',
  },
  text: {
    color: 'white',
    fontSize: 16,
  },
});
