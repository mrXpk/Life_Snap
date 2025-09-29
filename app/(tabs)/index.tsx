import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { fetchUnsplashImage } from '../services/unsplashService';

// Get screen dimensions for responsive design
const { width: screenWidth } = Dimensions.get('window');
const SPACING = 5;
const CENTER_CARD_WIDTH = screenWidth * 0.5; // Reduce width for better visibility of side cards

// Mock data for featured organisms carousel
const featuredOrganisms = [
  { id: '1', title: 'Sunflower', image: '🌻', name: 'Sunflower' },
  { id: '2', title: 'Lion', image: '🦁', name: 'Lion' },
  { id: '3', title: 'Shark', image: '🦈', name: 'Shark' },
  { id: '4', title: 'Amoeba', image: '🦠', name: 'Amoeba' },
  { id: '5', title: 'Aloe Vera', image: '🌿', name: 'Aloe Vera' },
  { id: '6', title: 'Dolphin', image: '🐬', name: 'Dolphin' },
  { id: '7', title: 'Eagle', image: '🦅', name: 'Eagle' },
  { id: '8', title: 'Paramecium', image: '🔬', name: 'Paramecium' },
];

// Mock data for history organisms with detailed information
const historyOrganisms = [
  { 
    id: '1', 
    name: 'Mushroom', 
    scientificName: 'Agaricus bisporus',
    image: '🍄',
    date: '2023-05-15',
    location: 'Central Park, NY',
    details: 'Common mushroom found in temperate regions'
  },
  { 
    id: '2', 
    name: 'Aloe Vera', 
    scientificName: 'Aloe barbadensis',
    image: '🌿',
    date: '2023-05-10',
    location: 'Home Garden',
    details: 'Succulent plant with medicinal properties'
  },
  { 
    id: '3', 
    name: 'Lychee', 
    scientificName: 'Litchi chinensis',
    image: '🍒',
    date: '2023-05-05',
    location: 'Local Market',
    details: 'Tropical fruit native to southern China'
  },
  { 
    id: '4', 
    name: 'Sunflower', 
    scientificName: 'Helianthus annuus',
    image: '🌻',
    date: '2023-04-28',
    location: 'Farmers Field',
    details: 'Annual plant with large flower heads'
  },
  { 
    id: '5', 
    name: 'Bamboo', 
    scientificName: 'Bambusoideae',
    image: '🎍',
    date: '2023-04-20',
    location: 'Botanical Garden',
    details: 'Fast-growing perennial grass family'
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [organismImages, setOrganismImages] = useState<Record<string, string>>({});
  const [historyOrganismImages, setHistoryOrganismImages] = useState<Record<string, string>>({});

  // Fetch images for featured organisms
  useEffect(() => {
    const fetchImages = async () => {
      const imageUrls: Record<string, string> = {};
      
      for (const organism of featuredOrganisms) {
        try {
          const imageUrl = await fetchUnsplashImage(organism.name);
          if (imageUrl) {
            imageUrls[organism.id] = imageUrl;
          }
        } catch (error) {
          console.error(`Error fetching image for ${organism.name}:`, error);
        }
      }
      
      setOrganismImages(imageUrls);
    };
    
    fetchImages();
  }, []);

  // Fetch images for history organisms
  useEffect(() => {
    const fetchHistoryImages = async () => {
      const imageUrls: Record<string, string> = {};
      
      for (const organism of historyOrganisms) {
        try {
          const imageUrl = await fetchUnsplashImage(organism.name);
          if (imageUrl) {
            imageUrls[organism.id] = imageUrl;
          }
        } catch (error) {
          console.error(`Error fetching image for ${organism.name}:`, error);
        }
      }
      
      setHistoryOrganismImages(imageUrls);
    };
    
    fetchHistoryImages();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % featuredOrganisms.length;
        flatListRef.current?.scrollToOffset({
          offset: nextIndex * CENTER_CARD_WIDTH,
          animated: true
        });
        return nextIndex;
      });
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSettingsPress = () => {
    router.push('/screens/settings');
  };

  const handleNotificationsPress = () => {
    router.push('/screens/notifications');
  };

  const handleOrganismPress = (organismName: string) => {
    router.push({
      pathname: '/screens/organismDetails',
      params: { organismName: organismName }
    });
  };

  const pickImage = async () => {
    // Request permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    // Launch image picker
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      // Navigate to image results screen with the selected image
      router.push({
        pathname: '/screens/imageResults',
        params: { imageUri: result.assets[0].uri }
      });
    }
  };

  const takePicture = async () => {
    // Request camera permissions
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera permissions to make this work!');
      return;
    }

    // Launch camera
    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      // Navigate to image results screen with the captured image
      router.push({
        pathname: '/screens/imageResults',
        params: { imageUri: result.assets[0].uri }
      });
    }
  };

  const renderFeaturedItem = ({ item, index }: { item: any; index: number }) => {
    const inputRange = [
      (index - 1) * CENTER_CARD_WIDTH,
      index * CENTER_CARD_WIDTH,
      (index + 1) * CENTER_CARD_WIDTH
    ];

    // Scale effect - center card larger, side cards smaller
    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.85, 1, 0.85], // Side cards 85% size, center 100%
      extrapolate: 'clamp'
    });

    // Opacity effect for depth
    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.7, 1, 0.7], // Side cards 70% opacity, center 100%
      extrapolate: 'clamp'
    });

    // Elevation effect - center card higher
    const elevation = scrollX.interpolate({
      inputRange,
      outputRange: [5, 20, 5], // Side cards lower elevation, center higher
      extrapolate: 'clamp'
    });

    // zIndex effect - center card on top
    const zIndex = scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0], // Side cards behind, center in front
      extrapolate: 'clamp'
    });

    // Position effect - slight vertical offset for depth
    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [10, 0, 10], // Side cards slightly lower, center card higher
      extrapolate: 'clamp'
    });

    return (
      <TouchableOpacity
        onPress={() => handleOrganismPress(item.name)}
        activeOpacity={0.8}
      >
        <Animated.View 
          style={[
            styles.featuredCard, 
            { 
              transform: [{ scale }, { translateY }],
              opacity,
              elevation,
              zIndex,
              marginHorizontal: SPACING, // Reduce spacing for better separation
            }
          ]}
        >
          {organismImages[item.id] ? (
            <Image 
              source={{ uri: organismImages[item.id] }} 
              style={styles.featuredImageReal}
              resizeMode="cover"
              onError={(error) => console.log(`Failed to load image for ${item.name}:`, error)}
            />
          ) : (
            <Text style={styles.featuredImage}>{item.image}</Text>
          )}
          <Text style={styles.featuredTitle}>{item.title}</Text>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const renderHistoryItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.historyCard}
      onPress={() => handleOrganismPress(item.name)}
    >
      {historyOrganismImages[item.id] ? (
        <Image 
          source={{ uri: historyOrganismImages[item.id] }} 
          style={styles.historyImageReal}
          resizeMode="cover"
          onError={(error) => console.log(`Failed to load image for ${item.name}:`, error)}
        />
      ) : (
        <Text style={styles.historyImage}>{item.image}</Text>
      )}
      <View style={styles.historyTextContainer}>
        <Text style={styles.historyName}>{item.name}</Text>
        <Text style={styles.historyScientificName}>{item.scientificName}</Text>
        <Text style={styles.historyDetails}>{item.details}</Text>
        <View style={styles.historyMetaContainer}>
          <Text style={styles.historyMeta}>{item.date}</Text>
          <Text style={styles.historyMeta}>{item.location}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>जीवSnap</Text>
        <View style={styles.headerIconsContainer}>
          <TouchableOpacity onPress={handleNotificationsPress} style={styles.headerIcon}>
            <Text style={styles.notificationsIcon}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSettingsPress} style={styles.headerIcon}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar - Main Focus */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIconLeft}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search organisms..."
            placeholderTextColor="#757575"
          />
          <View style={styles.searchIconsRight}>
            <TouchableOpacity onPress={takePicture}>
              <Text style={styles.searchIconRight}>📷</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={pickImage}>
              <Text style={styles.searchIconRight}>📤</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.searchHint}>Scan or search to discover nature</Text>
      </View>

      {/* Main Content */}
      <ScrollView 
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Feature Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <View style={styles.featuredContainer}>
            <Animated.FlatList
              ref={flatListRef}
              data={featuredOrganisms}
              renderItem={renderFeaturedItem}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: (screenWidth - CENTER_CARD_WIDTH) / 2 - 10,
              }}
              snapToInterval={CENTER_CARD_WIDTH + SPACING * 2} // Adjust snap point
              decelerationRate="fast"
              bounces={true}
              onScroll={Animated.event(
                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                { useNativeDriver: true }
              )}
              scrollEventThrottle={16}
              onMomentumScrollEnd={(ev) => {
                const index = Math.round(ev.nativeEvent.contentOffset.x / CENTER_CARD_WIDTH);
                setCurrentIndex(index);
              }}
            />
          </View>
          
          {/* Navigation Dots */}
          <View style={styles.paginationContainer}>
            {featuredOrganisms.map((_, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.paginationDot,
                  currentIndex === index && styles.paginationDotActive
                ]}
                onPress={() => {
                  flatListRef.current?.scrollToOffset({
                    offset: index * CENTER_CARD_WIDTH,
                    animated: true
                  });
                  setCurrentIndex(index);
                }}
              />
            ))}
          </View>
        </View>

        {/* History Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Discoveries</Text>
            <TouchableOpacity onPress={() => router.push('/screens/history')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.historyContainer}>
            {historyOrganisms.map((item) => renderHistoryItem({ item }))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsContainer}>
            <TouchableOpacity style={styles.quickActionCard} onPress={takePicture}>
              <Text style={styles.quickActionIcon}>📸</Text>
              <Text style={styles.quickActionText}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard} onPress={pickImage}>
              <Text style={styles.quickActionIcon}>📚</Text>
              <Text style={styles.quickActionText}>Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionCard} 
              onPress={() => router.push('/screens/notes')}
            >
              <Text style={styles.quickActionIcon}>📝</Text>
              <Text style={styles.quickActionText}>Notes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9', // Lighter nature green for better contrast
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#F1F8E9', // Match container background
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1B5E20', // Darker green for better visibility
  },
  headerIconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    padding: 5,
    marginLeft: 15,
  },
  notificationsIcon: {
    fontSize: 26,
    color: '#2E7D32', // Brand green
  },
  settingsIcon: {
    fontSize: 26,
    color: '#2E7D32', // Brand green
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 25,
    backgroundColor: '#E8F5E9', // Slightly darker green to create visual hierarchy
    paddingTop: 15,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 30, // More rounded corners
    paddingHorizontal: 20,
    paddingVertical: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 8,
    // Make search bar more prominent
    borderWidth: 1,
    borderColor: 'rgba(46, 125, 50, 0.1)',
  },
  searchIconLeft: {
    fontSize: 22,
    marginRight: 12,
    color: '#2E7D32', // Brand green
  },
  searchInput: {
    flex: 1,
    fontSize: 17,
    color: '#333333',
    fontWeight: '500',
  },
  searchIconsRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIconRight: {
    fontSize: 22,
    marginLeft: 18,
    color: '#2E7D32', // Brand green
  },
  searchHint: {
    fontSize: 14,
    color: '#757575',
    textAlign: 'center',
    marginTop: 12,
    fontWeight: '500',
  },
  contentContainer: {
    flex: 1,
    paddingTop: 5,
  },
  sectionContainer: {
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B5E20', // Darker green
    textTransform: 'none', // Remove uppercase for better readability
    marginLeft: 20, // Add left margin to align with content
  },
  seeAllText: {
    fontSize: 16,
    color: '#FFB74D', // Fresh orange
    fontWeight: '600',
  },
  featuredContainer: {
    height: 200, // Increased height to better accommodate images and text
    overflow: 'visible',
    marginBottom: 5,
    // Add background for depth
    backgroundColor: 'rgba(200, 230, 201, 0.3)', // Light green background
    borderRadius: 20,
    paddingVertical: 10,
  },
  featuredCard: {
    width: CENTER_CARD_WIDTH,
    height: CENTER_CARD_WIDTH, // Make it square
    backgroundColor: '#FFF8E1', // Light amber for better contrast
    borderRadius: 16,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10, // Add static elevation for better depth
    overflow: 'hidden', // Ensure images don't overflow
    // elevation will be animated
  },
  featuredImage: {
    fontSize: 32,
    marginBottom: 5,
  },
  featuredImageReal: {
    width: '100%',
    height: '70%',
    borderRadius: 12,
    marginBottom: 8,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B5E20', // Darker green
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  historyContainer: {
    paddingHorizontal: 20,
  },
  historyCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 12,
    marginBottom: 18,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  historyImage: {
    fontSize: 36,
    color: '#333333', // Deep charcoal
    width: 80,
    height: 80,
    textAlign: 'center',
    lineHeight: 80,
    marginRight: 15,
  },
  historyImageReal: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 15,
  },
  historyTextContainer: {
    flex: 1,
  },
  historyName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333', // Deep charcoal
    marginBottom: 4,
  },
  historyScientificName: {
    fontSize: 14,
    color: '#757575', // Neutral gray
    fontStyle: 'italic',
    marginBottom: 6,
  },
  historyDetails: {
    fontSize: 13,
    color: '#757575', // Neutral gray
    marginBottom: 8,
    lineHeight: 18,
  },
  historyMetaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  historyMeta: {
    fontSize: 12,
    color: '#757575', // Neutral gray
    fontWeight: '500',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  quickActionCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    width: '31%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  quickActionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B5E20',
    textAlign: 'center',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 2,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C8E6C9',
    marginHorizontal: 5,
  },
  paginationDotActive: {
    backgroundColor: '#2E7D32',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});