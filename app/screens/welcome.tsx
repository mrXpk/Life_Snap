import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    // Animate the welcome screen elements
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    router.replace('/screens/auth');
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          }
        ]}
      >
        <Text style={styles.logo}>🌿</Text>
        <Text style={styles.appName}>जीवSnap</Text>
        <Text style={styles.tagline}>Discover the Wonders of Nature</Text>
      </Animated.View>
      
      <Animated.View 
        style={[
          styles.contentContainer,
          {
            opacity: fadeAnim,
          }
        ]}
      >
        <Text style={styles.description}>
          Identify plants, animals, and fungi around you with our advanced recognition technology. 
          Learn about their characteristics, uses, and conservation status.
        </Text>
        
        <TouchableOpacity 
          style={styles.getStartedButton}
          onPress={handleGetStarted}
        >
          <Text style={styles.getStartedText}>Get Started</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.getStartedButton, { backgroundColor: 'transparent', marginTop: 15 }]}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={[styles.getStartedText, { color: '#2E7D32' }]}>Continue as Guest</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F8E9', // Light green background
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 100,
    marginBottom: 20,
    color: '#2E7D32', // Darker green
  },
  appName: {
    fontSize: 42,
    fontWeight: '800',
    color: '#1B5E20', // Even darker green
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  tagline: {
    fontSize: 20,
    color: '#4CAF50', // Medium green
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  contentContainer: {
    alignItems: 'center',
  },
  description: {
    fontSize: 16,
    color: '#757575', // Neutral gray
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
    fontWeight: '500',
    maxWidth: 300,
  },
  getStartedButton: {
    backgroundColor: '#2E7D32', // Darker green
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  getStartedText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
});