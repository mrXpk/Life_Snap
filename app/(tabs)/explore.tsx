import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { fetchUnsplashImage } from '../services/unsplashService';

const { width: screenWidth } = Dimensions.get('window');

// Mock data for all sections
const categories = [
  { id: 1, title: "Plant Life", icon: "🌱" },
  { id: 2, title: "Animal Life", icon: "🐾" },
  { id: 3, title: "Ocean Life", icon: "🌊" },
  { id: 4, title: "Micro Life", icon: "🔬" },
  { id: 5, title: "Fungi", icon: "🍄" },
  { id: 6, title: "Insects", icon: "🦋" },
  { id: 7, title: "Birds", icon: "🕊️" },
  { id: 8, title: "Reptiles", icon: "🐍" },
];

const featuredArticles = [
  { 
    id: 1, 
    title: "The Secret Language of Plants", 
    preview: "Plants communicate with each other and respond to their environment in ways that challenge our understanding of the natural world.", 
    image: "🌿",
    source: "Quanta Magazine",
    link: "https://www.quantamagazine.org/the-secret-language-of-plants-20131216/"
  },
  { 
    id: 2, 
    title: "7 Dangerous Plants You Should Never Touch", 
    preview: "Discover the plants that can cause serious harm just by touching them.", 
    image: "⚠️",
    source: "Britannica",
    link: "https://www.britannica.com/story/7-plants-you-cant-even-touch"
  },
  { 
    id: 3, 
    title: "Why Bees Are Essential to People and Planet", 
    preview: "Learn how bees contribute to our ecosystem and why their decline is concerning.", 
    image: "🐝",
    source: "UNEP",
    link: "https://www.unep.org/news-and-stories/story/why-bees-are-essential-people-and-planet"
  },
  { 
    id: 4, 
    title: "Poisonous Flowers and Plants: Identifying Toxic Risks Around You", 
    preview: "Identify common toxic plants in your garden and environment.", 
    image: "🌸",
    source: "Gardenia",
    link: "https://www.gardenia.net/guide/poisonous-flowers-plants-toxic-beauty-in-your-garden"
  },
  { 
    id: 5, 
    title: "How Bees Affect the Food Chain", 
    preview: "Understand the crucial role bees play in maintaining our food ecosystem.", 
    image: "🍯",
    source: "Greater Good",
    link: "https://greatergood.org/blog/how-bees-affect-the-food-chain"
  },
  { 
    id: 6, 
    title: "Medicinal Plants You Walk Past Every Day", 
    preview: "Common plants with powerful healing properties.", 
    image: "🌿",
    source: "Smithsonian Magazine",
    link: "#"
  },
  { 
    id: 7, 
    title: "10 Animals Endangered in 2025", 
    preview: "Learn about species at risk and conservation efforts.", 
    image: "🦏",
    source: "World Wildlife Fund",
    link: "#"
  },
];

const specialSections = [
  { 
    id: 1, 
    title: "Poisonous & Dangerous", 
    icon: "⚠️", 
    items: [
      "Oleander (Nerium oleander)",
      "Deadly Nightshade (Atropa belladonna)", 
      "Castor Bean (Ricinus communis)",
      "Water Hemlock (Cicuta spp.)",
      "Rosary Pea (Abrus precatorius)",
      "King Cobra (Ophiophagus hannah)",
      "Box Jellyfish (Chironex fleckeri)",
      "Poison Dart Frog (Dendrobatidae family)",
      "Stonefish (Synanceia)",
      "Blue-Ringed Octopus (Hapalochlaena)",
      "Death Cap Mushroom (Amanita phalloides)",
      "Destroying Angel Mushroom (Amanita bisporigera)"
    ],
    categories: [
      { name: "Poisonous Plants", icon: "🌿", color: "#81C784" },
      { name: "Dangerous Animals", icon: "🐍", color: "#FF8A65" },
      { name: "Poisonous Fungi", icon: "🍄", color: "#A1887F" }
    ],
    details: {
      "Oleander (Nerium oleander)": { type: "plant", danger: "Extremely toxic if ingested; affects the heart." },
      "Deadly Nightshade (Atropa belladonna)": { type: "plant", danger: "Contains atropine; causes hallucinations and fatal poisoning." },
      "Castor Bean (Ricinus communis)": { type: "plant", danger: "Source of ricin, one of the most lethal natural toxins." },
      "Water Hemlock (Cicuta spp.)": { type: "plant", danger: "One of North America's most toxic plants." },
      "Rosary Pea (Abrus precatorius)": { type: "plant", danger: "Contains abrin, even more toxic than ricin." },
      "King Cobra (Ophiophagus hannah)": { type: "animal", danger: "The world's longest venomous snake; neurotoxic venom." },
      "Box Jellyfish (Chironex fleckeri)": { type: "animal", danger: "Deadly stings; found in Indo-Pacific waters." },
      "Poison Dart Frog (Dendrobatidae family)": { type: "animal", danger: "Tiny but skin secretes powerful toxins." },
      "Stonefish (Synanceia)": { type: "animal", danger: "Venomous spines, camouflage in reefs; extremely painful sting." },
      "Blue-Ringed Octopus (Hapalochlaena)": { type: "animal", danger: "Small but deadly; venom can cause paralysis and death." },
      "Death Cap Mushroom (Amanita phalloides)": { type: "fungi", danger: "Responsible for most mushroom poisoning deaths worldwide." },
      "Destroying Angel Mushroom (Amanita bisporigera)": { type: "fungi", danger: "Another highly toxic Amanita species." }
    }
  },
  { 
    id: 2, 
    title: "Medicinal Plants", 
    icon: "🌿", 
    items: [
      "Neem (Azadirachta indica)",
      "Tulsi / Holy Basil (Ocimum tenuiflorum)", 
      "Aloe Vera (Aloe barbadensis miller)",
      "Turmeric (Curcuma longa)",
      "Ginseng (Panax ginseng)"
    ],
    details: {
      "Neem (Azadirachta indica)": { benefit: "Antibacterial, antifungal, used in traditional medicine." },
      "Tulsi / Holy Basil (Ocimum tenuiflorum)": { benefit: "Immunity booster, used in Ayurveda." },
      "Aloe Vera (Aloe barbadensis miller)": { benefit: "Skin healing, burns, digestion aid." },
      "Turmeric (Curcuma longa)": { benefit: "Anti-inflammatory, antioxidant, widely used in medicine & food." },
      "Ginseng (Panax ginseng)": { benefit: "Boosts energy, reduces stress, supports immunity." }
    }
  },
  { 
    id: 3, 
    title: "Edible Mushrooms", 
    icon: "🍄", 
    items: [
      "Button Mushroom (Agaricus bisporus)",
      "Shiitake Mushroom (Lentinula edodes)",
      "Oyster Mushroom (Pleurotus ostreatus)",
      "Chanterelle Mushroom (Cantharellus cibarius)",
      "Porcini Mushroom (Boletus edulis)"
    ],
    details: {
      "Button Mushroom (Agaricus bisporus)": { description: "Commonly eaten worldwide, mild flavor." },
      "Shiitake Mushroom (Lentinula edodes)": { description: "Rich in umami, boosts immunity." },
      "Oyster Mushroom (Pleurotus ostreatus)": { description: "Fast-growing, nutritious, mild taste." },
      "Chanterelle Mushroom (Cantharellus cibarius)": { description: "Delicate flavor, high in vitamins." },
      "Porcini Mushroom (Boletus edulis)": { description: "Gourmet mushroom, nutty and earthy taste." }
    }
  },
  { 
    id: 4, 
    title: "Endangered Species", 
    icon: "🐼", 
    items: [
      "Giant Panda (Ailuropoda melanoleuca)",
      "Snow Leopard (Panthera uncia)",
      "Orangutan (Pongo pygmaeus & Pongo abelii)",
      "Green Sea Turtle (Chelonia mydas)",
      "Axolotl (Ambystoma mexicanum)"
    ],
    details: {
      "Giant Panda (Ailuropoda melanoleuca)": { threat: "Icon of conservation efforts." },
      "Snow Leopard (Panthera uncia)": { threat: "Rare mountain big cat." },
      "Orangutan (Pongo pygmaeus & Pongo abelii)": { threat: "Critically endangered great apes." },
      "Green Sea Turtle (Chelonia mydas)": { threat: "Threatened by habitat loss & plastic pollution." },
      "Axolotl (Ambystoma mexicanum)": { threat: "Critically endangered amphibian from Mexico." }
    }
  },
];

const quizzes = [
  { id: 1, question: "Guess the leaf 🍃", type: "image", description: "Test your knowledge of plant identification" },
  { id: 2, question: "Which bird sound is this? 🎶", type: "audio", description: "Listen and identify the bird species" },
  { id: 3, question: "True or False: Octopuses have three hearts", type: "boolean", description: "Test your marine biology knowledge" },
  { id: 4, question: "Which of these is a medicinal plant?", type: "multiple", description: "Identify healing plants from around the world" },
  { id: 5, question: "What's the largest living organism on Earth?", type: "multiple", description: "Discover fascinating facts about nature" },
];

const dailyFact = {
  fact: "A group of flamingos is called a 'flamboyance'!",
  icon: "🦩"
};

const nearbyDiscoveries = [
  { id: 1, name: "Oak Trees", count: "12 found nearby", icon: "🌳" },
  { id: 2, name: "Robins", count: "5 spotted today", icon: "🐦" },
];

// Card width for carousels
const CARD_WIDTH = screenWidth * 0.8;
const SMALL_CARD_WIDTH = screenWidth * 0.7;
const SPACING = 10;

export default function ExploreScreen() {
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;
  const featuredScrollX = useRef(new Animated.Value(0)).current;
  const [sectionImages, setSectionImages] = useState<Record<string, string>>({});
  
  // Fetch images for special sections
  useEffect(() => {
    const fetchSectionImages = async () => {
      const imageUrls: Record<string, string> = {};
      
      // Fetch images for special sections
      for (const section of specialSections) {
        try {
          // Use the first item in the section as the search term
          if (section.items && section.items.length > 0) {
            const searchTerm = section.items[0].split(' (')[0]; // Extract name before parentheses
            const imageUrl = await fetchUnsplashImage(searchTerm);
            if (imageUrl) {
              imageUrls[section.title] = imageUrl;
            }
          }
        } catch (error) {
          console.error(`Error fetching image for ${section.title}:`, error);
        }
      }
      
      // Fetch images for featured articles
      for (const article of featuredArticles) {
        try {
          const imageUrl = await fetchUnsplashImage(article.title);
          if (imageUrl) {
            imageUrls[article.id] = imageUrl;
          }
        } catch (error) {
          console.error(`Error fetching image for article ${article.id}:`, error);
        }
      }
      
      setSectionImages(imageUrls);
    };
    
    fetchSectionImages();
  }, []);

  const handleSettingsPress = () => {
    router.push('/screens/settings');
  };

  const handlePoisonousDangerousPress = () => {
    router.push('/screens/poisonousDangerous');
  };

  const handleMedicinalPlantsPress = () => {
    router.push('/screens/medicinalPlants');
  };

  const handleEdibleMushroomsPress = () => {
    router.push('/screens/edibleMushrooms');
  };

  const handleEndangeredSpeciesPress = () => {
    router.push('/screens/endangeredSpecies');
  };

  const openArticle = async (url: string) => {
    if (url && url !== '#') {
      await WebBrowser.openBrowserAsync(url);
    }
  };

  const handleSeeAllArticles = () => {
    router.push('/screens/featuredArticles');
  };

  const handleTakeQuiz = (quiz: any) => {
    router.push(`/screens/quiz?quizId=${quiz.id}`);
  };

  const renderCategory = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text style={styles.categoryTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  const renderFeaturedArticle = ({ item, index }: { item: any; index: number }) => {
    const inputRange = [
      (index - 1) * CARD_WIDTH,
      index * CARD_WIDTH,
      (index + 1) * CARD_WIDTH
    ];

    const scale = featuredScrollX.interpolate({
      inputRange,
      outputRange: [0.9, 1, 0.9],
      extrapolate: 'clamp'
    });

    const opacity = featuredScrollX.interpolate({
      inputRange,
      outputRange: [0.7, 1, 0.7],
      extrapolate: 'clamp'
    });

    return (
      <Animated.View 
        style={[
          styles.featuredCard, 
          { 
            transform: [{ scale }],
            opacity,
          }
        ]}
      >
        {sectionImages[item.id] ? (
          <Image 
            source={{ uri: sectionImages[item.id] }} 
            style={styles.articleImageReal}
            resizeMode="cover"
            onError={(error) => console.log(`Failed to load image for article ${item.id}:`, error)}
          />
        ) : (
          <Text style={styles.articleImage}>{item.image}</Text>
        )}
        <View style={styles.articleContent}>
          <Text style={styles.articleTitle}>{item.title}</Text>
          <Text style={styles.articleSource}>{item.source}</Text>
          <Text style={styles.articlePreview}>{item.preview}</Text>
          <TouchableOpacity 
            style={styles.readMoreButton}
            onPress={() => openArticle(item.link)}
          >
            <Text style={styles.readMoreText}>Read More</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  const renderSpecialSection = ({ item }: { item: any }) => {
    // Special handling for Poisonous & Dangerous section
    if (item.id === 1) {
      return (
        <TouchableOpacity style={styles.specialSectionCard} onPress={handlePoisonousDangerousPress}>
          {sectionImages[item.title] ? (
            <Image 
              source={{ uri: sectionImages[item.title] }} 
              style={styles.specialSectionImage}
              resizeMode="cover"
              onError={(error) => console.log(`Failed to load image for ${item.title}:`, error)}
            />
          ) : (
            <Text style={styles.specialSectionIcon}>{item.icon}</Text>
          )}
          <Text style={styles.specialSectionTitle}>{item.title}</Text>
          
          {/* Category Tags */}
          <View style={styles.categoryTagsContainer}>
            {item.categories.map((category: any, index: number) => (
              <View 
                key={index} 
                style={[styles.categoryTag, { backgroundColor: category.color }]}
              >
                <Text style={styles.categoryTagIcon}>{category.icon}</Text>
                <Text style={styles.categoryTagText}>{category.name}</Text>
              </View>
            ))}
          </View>
          
          {/* Items with danger indicators */}
          <View style={styles.itemsContainer}>
            {item.items.slice(0, 4).map((itemName: string, index: number) => (
              <View key={index} style={styles.dangerItemContainer}>
                <Text style={styles.dangerIcon}>⚠️</Text>
                <Text style={styles.itemText} numberOfLines={1}>{itemName}</Text>
              </View>
            ))}
            {item.items.length > 4 && (
              <Text style={styles.moreText}>+{item.items.length - 4} more dangerous species</Text>
            )}
          </View>
          
          {/* Safety Note */}
          <View style={styles.safetyNote}>
            <Text style={styles.safetyNoteText}>⚠️ Avoid contact with these species</Text>
          </View>
        </TouchableOpacity>
      );
    }
    
    // Special handling for Medicinal Plants section
    if (item.id === 2) {
      return (
        <TouchableOpacity style={styles.specialSectionCard} onPress={handleMedicinalPlantsPress}>
          {sectionImages[item.title] ? (
            <Image 
              source={{ uri: sectionImages[item.title] }} 
              style={styles.specialSectionImage}
              resizeMode="cover"
              onError={(error) => console.log(`Failed to load image for ${item.title}:`, error)}
            />
          ) : (
            <Text style={styles.specialSectionIcon}>{item.icon}</Text>
          )}
          <Text style={styles.specialSectionTitle}>{item.title}</Text>
          <View style={styles.itemsContainer}>
            {item.items.slice(0, 3).map((itemName: string, index: number) => (
              <Text key={index} style={styles.itemText}>• {itemName}</Text>
            ))}
            {item.items.length > 3 && (
              <Text style={styles.moreText}>+{item.items.length - 3} more plants</Text>
            )}
          </View>
        </TouchableOpacity>
      );
    }
    
    // Special handling for Edible Mushrooms section
    if (item.id === 3) {
      return (
        <TouchableOpacity style={styles.specialSectionCard} onPress={handleEdibleMushroomsPress}>
          {sectionImages[item.title] ? (
            <Image 
              source={{ uri: sectionImages[item.title] }} 
              style={styles.specialSectionImage}
              resizeMode="cover"
              onError={(error) => console.log(`Failed to load image for ${item.title}:`, error)}
            />
          ) : (
            <Text style={styles.specialSectionIcon}>{item.icon}</Text>
          )}
          <Text style={styles.specialSectionTitle}>{item.title}</Text>
          <View style={styles.itemsContainer}>
            {item.items.slice(0, 3).map((itemName: string, index: number) => (
              <Text key={index} style={styles.itemText}>• {itemName}</Text>
            ))}
            {item.items.length > 3 && (
              <Text style={styles.moreText}>+{item.items.length - 3} more mushrooms</Text>
            )}
          </View>
        </TouchableOpacity>
      );
    }
    
    // Special handling for Endangered Species section
    if (item.id === 4) {
      return (
        <TouchableOpacity style={styles.specialSectionCard} onPress={handleEndangeredSpeciesPress}>
          {sectionImages[item.title] ? (
            <Image 
              source={{ uri: sectionImages[item.title] }} 
              style={styles.specialSectionImage}
              resizeMode="cover"
              onError={(error) => console.log(`Failed to load image for ${item.title}:`, error)}
            />
          ) : (
            <Text style={styles.specialSectionIcon}>{item.icon}</Text>
          )}
          <Text style={styles.specialSectionTitle}>{item.title}</Text>
          <View style={styles.itemsContainer}>
            {item.items.slice(0, 3).map((itemName: string, index: number) => (
              <Text key={index} style={styles.itemText}>• {itemName}</Text>
            ))}
            {item.items.length > 3 && (
              <Text style={styles.moreText}>+{item.items.length - 3} more species</Text>
            )}
          </View>
        </TouchableOpacity>
      );
    }
    
    // Default rendering for other special sections (if any)
    return (
      <TouchableOpacity style={styles.specialSectionCard}>
        {sectionImages[item.title] ? (
          <Image 
            source={{ uri: sectionImages[item.title] }} 
            style={styles.specialSectionImage}
            resizeMode="cover"
            onError={(error) => console.log(`Failed to load image for ${item.title}:`, error)}
          />
        ) : (
          <Text style={styles.specialSectionIcon}>{item.icon}</Text>
        )}
        <Text style={styles.specialSectionTitle}>{item.title}</Text>
        <View style={styles.itemsContainer}>
          {item.items.slice(0, 3).map((itemName: string, index: number) => (
            <Text key={index} style={styles.itemText}>• {itemName}</Text>
          ))}
          {item.items.length > 3 && (
            <Text style={styles.moreText}>+{item.items.length - 3} more</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderQuiz = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.quizCard} onPress={() => handleTakeQuiz(item)}>
      <Text style={styles.quizQuestion}>{item.question}</Text>
      <Text style={styles.quizDescription}>{item.description}</Text>
      <View style={styles.quizTypeBadge}>
        <Text style={styles.quizTypeText}>{item.type}</Text>
      </View>
      <TouchableOpacity style={styles.takeQuizButton} onPress={() => handleTakeQuiz(item)}>
        <Text style={styles.takeQuizText}>Take Quiz</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderNearbyDiscovery = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.nearbyCard}>
      <Text style={styles.nearbyIcon}>{item.icon}</Text>
      <View style={styles.nearbyContent}>
        <Text style={styles.nearbyName}>{item.name}</Text>
        <Text style={styles.nearbyCount}>{item.count}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>LifeSnap</Text>
        <TouchableOpacity onPress={handleSettingsPress}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIconLeft}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search organisms..."
            placeholderTextColor="#757575"
          />
          <View style={styles.searchIconsRight}>
            <TouchableOpacity>
              <Text style={styles.searchIconRight}>📷</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.searchIconRight}>📎</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Categories Hub */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Discovery Gateway</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.categoriesGrid}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Featured Articles */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Articles</Text>
          <TouchableOpacity onPress={handleSeeAllArticles}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.carouselContainer}>
          <Animated.FlatList
            data={featuredArticles}
            renderItem={renderFeaturedArticle}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContent}
            snapToInterval={CARD_WIDTH}
            decelerationRate="fast"
            bounces={false}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: featuredScrollX } } }],
              { useNativeDriver: true }
            )}
          />
        </View>
      </View>

      {/* Special Sections */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Special Collections</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={specialSections}
          renderItem={renderSpecialSection}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.specialSectionsContainer}
        />
      </View>

      {/* Daily Fact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Life of the Day</Text>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>{dailyFact.icon}</Text>
          <Text style={styles.factText}>{dailyFact.fact}</Text>
        </View>
      </View>

      {/* Interactive Fun */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Interactive Fun</Text>
        <FlatList
          data={quizzes}
          renderItem={renderQuiz}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quizzesContainer}
        />
      </View>

      {/* Nearby Discoveries */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Local Discoveries</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={nearbyDiscoveries}
          renderItem={renderNearbyDiscovery}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.nearbyContainer}
        />
      </View>

      {/* Community Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Community Contributions</Text>
        <View style={styles.communitySection}>
          <TouchableOpacity style={styles.communityCard}>
            <Text style={styles.communityIcon}>📝</Text>
            <Text style={styles.communityText}>Share Your Discovery</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.communityCard}>
            <Text style={styles.communityIcon}>👍</Text>
            <Text style={styles.communityText}>Popular Observations</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Floating Action Button for Notes */}
      <TouchableOpacity 
        style={styles.notesFab} 
        onPress={() => router.push('/screens/notes')}
      >
        <Text style={styles.notesFabText}>📝</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9', // Soft nature green
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#E8F5E9', // Soft nature green
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32', // Brand green
  },
  settingsIcon: {
    fontSize: 24,
    color: '#2E7D32', // Brand green
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchIconLeft: {
    fontSize: 20,
    marginRight: 10,
    color: '#757575',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
  },
  searchIconsRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIconRight: {
    fontSize: 20,
    marginLeft: 15,
    color: '#757575',
  },
  section: {
    marginVertical: 10,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20', // Darker green
    textTransform: 'uppercase',
  },
  seeAllText: {
    fontSize: 14,
    color: '#FFB74D', // Fresh orange
    fontWeight: '600',
  },
  categoriesGrid: {
    paddingBottom: 10,
  },
  categoryCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    minWidth: (screenWidth / 2) - 30,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 10,
    color: '#333333', // Deep charcoal
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333', // Deep charcoal
    textAlign: 'center',
  },
  carouselContainer: {
    height: 200,
  },
  carouselContent: {
    paddingHorizontal: (screenWidth - CARD_WIDTH) / 2,
  },
  featuredCard: {
    width: CARD_WIDTH,
    backgroundColor: '#FFB74D', // Fresh orange
    borderRadius: 15,
    overflow: 'hidden',
    marginHorizontal: SPACING,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    flexDirection: 'row',
  },
  articleImage: {
    fontSize: 48,
    padding: 15,
    backgroundColor: '#FFD54F', // Golden yellow
  },
  articleImageReal: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginBottom: 15,
  },
  articleContent: {
    flex: 1,
    padding: 15,
    justifyContent: 'space-between',
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E20', // Darker green
  },
  articleSource: {
    fontSize: 12,
    color: '#8D6E63', // Warm earth brown
    fontWeight: '600',
    marginTop: 3,
  },
  articlePreview: {
    fontSize: 12,
    color: '#757575', // Neutral gray
    marginTop: 5,
  },
  readMoreButton: {
    backgroundColor: '#1B5E20', // Darker green
    borderRadius: 15,
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  readMoreText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  specialSectionsContainer: {
    paddingVertical: 10,
  },
  specialSectionCard: {
    width: SMALL_CARD_WIDTH,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  specialSectionIcon: {
    fontSize: 28,
    marginBottom: 10,
    color: '#333333', // Deep charcoal
  },
  specialSectionImage: {
    width: '100%',
    height: 100,
    borderRadius: 10,
    marginBottom: 10,
  },
  specialSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E20', // Darker green
    marginBottom: 10,
  },
  itemsContainer: {
    marginTop: 5,
  },
  itemText: {
    fontSize: 12,
    color: '#757575', // Neutral gray
    marginBottom: 3,
  },
  moreText: {
    fontSize: 12,
    color: '#FFB74D', // Fresh orange
    fontWeight: '600',
    marginTop: 5,
  },
  categoryTagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 8,
  },
  categoryTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  categoryTagIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  categoryTagText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'white',
  },
  dangerItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  dangerIcon: {
    fontSize: 12,
    marginRight: 6,
    color: '#E53935', // Red for danger
  },
  safetyNote: {
    marginTop: 10,
    padding: 8,
    backgroundColor: '#FFEBEE', // Light red background
    borderRadius: 8,
  },
  safetyNoteText: {
    fontSize: 11,
    color: '#C62828', // Dark red
    fontWeight: '600',
    textAlign: 'center',
  },
  factCard: {
    backgroundColor: '#FFD54F', // Golden yellow
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  factIcon: {
    fontSize: 32,
    marginRight: 15,
    color: '#1B5E20', // Darker green
  },
  factText: {
    fontSize: 16,
    color: '#1B5E20', // Darker green
    flex: 1,
    fontWeight: '500',
  },
  quizzesContainer: {
    paddingVertical: 10,
  },
  quizCard: {
    backgroundColor: '#FFB74D', // Fresh orange
    borderRadius: 15,
    padding: 20,
    marginRight: 15,
    width: screenWidth * 0.7,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  quizQuestion: {
    fontSize: 16,
    color: '#1B5E20', // Darker green
    fontWeight: '500',
    marginBottom: 10,
  },
  quizDescription: {
    fontSize: 14,
    color: '#5D4037',
    marginBottom: 15,
    lineHeight: 20,
  },
  quizTypeBadge: {
    backgroundColor: '#1B5E20',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    marginBottom: 15,
  },
  quizTypeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  takeQuizButton: {
    backgroundColor: '#1B5E20', // Darker green
    borderRadius: 15,
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignSelf: 'flex-start',
  },
  takeQuizText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  nearbyContainer: {
    paddingVertical: 10,
  },
  nearbyCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    width: screenWidth * 0.7,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  nearbyIcon: {
    fontSize: 28,
    marginRight: 15,
    color: '#333333', // Deep charcoal
  },
  nearbyContent: {
    flex: 1,
  },
  nearbyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333', // Deep charcoal
  },
  nearbyCount: {
    fontSize: 12,
    color: '#757575', // Neutral gray
    marginTop: 3,
  },
  communitySection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  communityCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    width: '48%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  communityIcon: {
    fontSize: 32,
    marginBottom: 10,
    color: '#333333', // Deep charcoal
  },
  communityText: {
    fontSize: 14,
    color: '#333333', // Deep charcoal
    textAlign: 'center',
    fontWeight: '500',
  },
  notesFab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#FFB74D', // Fresh orange
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
  },
  notesFabText: {
    fontSize: 24,
    color: '#1B5E20', // Darker green
  },
});
