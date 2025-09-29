import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Mock identification results in a specific sequence for presentation
const presentationSequence = [
  // First result - Aloe Vera
  {
    id: 1,
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis",
    confidence: 95,
    description: "A succulent plant with medicinal properties, known for its soothing gel used in skincare and healing.",
    emoji: "🌿"
  },
  // Second result - Orangutan
  {
    id: 2,
    name: "Orangutan",
    scientificName: "Pongo pygmaeus",
    confidence: 92,
    description: "A great ape native to Indonesia and Malaysia, known for its reddish hair and high intelligence.",
    emoji: "🦧"
  },
  // Third result - Butterfly
  {
    id: 3,
    name: "Monarch Butterfly",
    scientificName: "Danaus plexippus",
    confidence: 89,
    description: "A milkweed butterfly famous for its migratory behavior and distinctive orange and black wings.",
    emoji: "🦋"
  }
];

// Random results for searches after the third one
const randomResults = [
  {
    id: 4,
    name: "Sunflower",
    scientificName: "Helianthus annuus",
    confidence: 92,
    description: "A tall annual plant with a large flower head, known for its bright yellow petals and edible seeds.",
    emoji: "🌻"
  },
  {
    id: 5,
    name: "Red Fox",
    scientificName: "Vulpes vulpes",
    confidence: 87,
    description: "A medium-sized carnivorous mammal with reddish fur, known for its cunning behavior.",
    emoji: "🦊"
  },
  {
    id: 6,
    name: "Ladybug",
    scientificName: "Coccinellidae",
    confidence: 82,
    description: "A small beetle with a dome-shaped body, often red with black spots.",
    emoji: "🐞"
  },
  {
    id: 7,
    name: "Rose",
    scientificName: "Rosa spp.",
    confidence: 94,
    description: "A woody perennial flowering plant of the genus Rosa, known for its beauty and fragrance.",
    emoji: "🌹"
  },
  {
    id: 8,
    name: "Elephant",
    scientificName: "Loxodonta africana",
    confidence: 88,
    description: "The largest land animal, known for its intelligence and strong family bonds.",
    emoji: "🐘"
  }
];

// Global variable to track the number of searches (in a real app, this would be stored in a context or state management system)
let searchCount = 0;

const ImageResultsScreen = () => {
  const router = useRouter();
  const { imageUri } = useLocalSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    // Increment search count
    searchCount++;
    
    // Simulate image processing delay
    const timer = setTimeout(() => {
      // Determine which result to show based on search count
      if (searchCount <= 3) {
        // Show predefined sequence
        setResult(presentationSequence[searchCount - 1]);
      } else {
        // Show random result
        const randomIndex = Math.floor(Math.random() * randomResults.length);
        setResult(randomResults[randomIndex]);
      }
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleResultPress = () => {
    // Navigate to the detailed organism screen
    router.push({
      pathname: '/screens/organismDetails',
      params: { organismName: result.name }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Identification Results</Text>
        <View style={{ width: 30 }} />
      </View>

      {imageUri ? (
        <Image source={{ uri: imageUri as string }} style={styles.selectedImage} />
      ) : (
        <View style={styles.placeholderImageContainer}>
          <Text style={styles.placeholderText}>No image selected</Text>
        </View>
      )}

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text style={styles.loadingText}>Analyzing image...</Text>
          <Text style={styles.loadingSubtext}>This may take a few seconds</Text>
        </View>
      ) : (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Top Match</Text>
          <TouchableOpacity style={styles.resultItem} onPress={handleResultPress}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultEmoji}>{result.emoji}</Text>
              <View style={styles.resultTextContainer}>
                <Text style={styles.resultName}>{result.name}</Text>
                <Text style={styles.resultScientificName}>{result.scientificName}</Text>
              </View>
              <View style={styles.confidenceContainer}>
                <Text style={styles.confidenceText}>{result.confidence}%</Text>
              </View>
            </View>
            <Text style={styles.resultDescription}>{result.description}</Text>
            <Text style={styles.tapToViewText}>Tap to view detailed information</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#F1F8E9',
  },
  backButton: {
    padding: 5,
  },
  backIcon: {
    fontSize: 24,
    color: '#2E7D32',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B5E20',
  },
  selectedImage: {
    width: '90%',
    height: 200,
    borderRadius: 15,
    alignSelf: 'center',
    marginVertical: 20,
    resizeMode: 'cover',
  },
  placeholderImageContainer: {
    width: '90%',
    height: 200,
    borderRadius: 15,
    alignSelf: 'center',
    marginVertical: 20,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#757575',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  loadingText: {
    fontSize: 18,
    color: '#1B5E20',
    marginTop: 20,
    fontWeight: '600',
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#757575',
    marginTop: 10,
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 15,
  },
  resultItem: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  resultEmoji: {
    fontSize: 30,
    marginRight: 15,
  },
  resultTextContainer: {
    flex: 1,
  },
  resultName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B5E20',
  },
  resultScientificName: {
    fontSize: 14,
    color: '#757575',
    fontStyle: 'italic',
  },
  confidenceContainer: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  confidenceText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2E7D32',
  },
  resultDescription: {
    fontSize: 14,
    color: '#757575',
    lineHeight: 20,
    marginBottom: 10,
  },
  tapToViewText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default ImageResultsScreen;