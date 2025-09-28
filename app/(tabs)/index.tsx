import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useRef, useState } from 'react';
import { Animated, Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Get screen dimensions for responsive design
const { width: screenWidth } = Dimensions.get('window');
const SPACING = 10;
const CENTER_CARD_WIDTH = screenWidth * 0.7; // Reduce width for better visibility of side cards

// Mock data for featured organisms carousel
const featuredOrganisms = [
  { id: '1', title: 'Sunflower', image: '🌻' },
  { id: '2', title: 'Lion', image: '🦁' },
  { id: '3', title: 'Shark', image: '🦈' },
  { id: '4', title: 'Amoeba', image: '🦠' },
  { id: '5', title: 'Aloe Vera', image: '🌿' },
  { id: '6', title: 'Dolphin', image: '🐬' },
  { id: '7', title: 'Eagle', image: '🦅' },
  { id: '8', title: 'Paramecium', image: '🔬' },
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
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleSettingsPress = () => {
    router.push('/screens/settings');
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
      setSelectedImage(result.assets[0].uri);
      // Here you would typically process the image or navigate to a processing screen
      alert('Image selected! Ready for processing.');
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
      setSelectedImage(result.assets[0].uri);
      // Here you would typically process the image or navigate to a processing screen
      alert('Photo taken! Ready for identification.');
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
      outputRange: [3, 12, 3], // Side cards lower elevation, center higher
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
      <Animated.View 
        style={[
          styles.featuredCard, 
          { 
            transform: [{ scale }, { translateY }],
            opacity,
            elevation,
            zIndex,
            marginHorizontal: SPACING * 2, // Increase spacing for better separation
          }
        ]}
      >
        <Text style={styles.featuredImage}>{item.image}</Text>
        <Text style={styles.featuredTitle}>{item.title}</Text>
      </Animated.View>
    );
  };

  const renderHistoryItem = ({ item }: { item: any }) => (
    <View style={styles.historyCard}>
      <Text style={styles.historyImage}>{item.image}</Text>
      <View style={styles.historyTextContainer}>
        <Text style={styles.historyName}>{item.name}</Text>
        <Text style={styles.historyScientificName}>{item.scientificName}</Text>
        <Text style={styles.historyDetails}>{item.details}</Text>
        <View style={styles.historyMetaContainer}>
          <Text style={styles.historyMeta}>{item.date}</Text>
          <Text style={styles.historyMeta}>{item.location}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>LifeSnap</Text>
        <TouchableOpacity onPress={handleSettingsPress}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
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
              data={featuredOrganisms}
              renderItem={renderFeaturedItem}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: (screenWidth - CENTER_CARD_WIDTH) / 2 - 20,
              }}
              snapToInterval={CENTER_CARD_WIDTH + SPACING * 4} // Adjust snap point
              decelerationRate="fast"
              bounces={true}
              onScroll={Animated.event(
                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                { useNativeDriver: true }
              )}
              scrollEventThrottle={16}
            />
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
            <TouchableOpacity style={styles.quickActionCard}>
              <Text style={styles.quickActionIcon}>📸</Text>
              <Text style={styles.quickActionText}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <Text style={styles.quickActionIcon}>📚</Text>
              <Text style={styles.quickActionText}>Guide</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <Text style={styles.quickActionIcon}>📍</Text>
              <Text style={styles.quickActionText}>Nearby</Text>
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
  settingsIcon: {
    fontSize: 26,
    color: '#2E7D32', // Brand green
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 25,
    backgroundColor: '#E8F5E9', // Slightly darker green to create visual hierarchy
    paddingTop: 10,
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
    marginTop: 10,
    fontWeight: '500',
  },
  contentContainer: {
    flex: 1,
  },
  sectionContainer: {
    marginBottom: 35,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B5E20', // Darker green
    textTransform: 'none', // Remove uppercase for better readability
    marginLeft: 20, // Add left margin to align with content
  },
  seeAllText: {
    fontSize: 15,
    color: '#FFB74D', // Fresh orange
    fontWeight: '600',
  },
  featuredContainer: {
    height: 250, // Increase height to accommodate the stacked effect
    overflow: 'visible', // Allow cards to overflow for the 3D effect
  },
  featuredCard: {
    width: CENTER_CARD_WIDTH,
    backgroundColor: '#FFF8E1', // Light amber for better contrast
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    // elevation will be animated
  },
  featuredImage: {
    fontSize: 60,
    marginBottom: 15,
  },
  featuredTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B5E20', // Darker green
  },
  historyContainer: {
    paddingHorizontal: 20,
  },
  historyCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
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
  },
  historyImage: {
    fontSize: 36,
    marginRight: 18,
    color: '#333333', // Deep charcoal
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
    fontSize: 15,
    color: '#757575', // Neutral gray
    fontStyle: 'italic',
    marginBottom: 6,
  },
  historyDetails: {
    fontSize: 14,
    color: '#757575', // Neutral gray
    marginBottom: 12,
    lineHeight: 20,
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
  },
});