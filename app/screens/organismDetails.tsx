import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getOrganismDetails } from '../services/geminiService';
import { fetchUnsplashImage } from '../services/unsplashService';

// Detailed information for organisms
const organismDetails: Record<string, any> = {
  "Aloe Vera": {
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis",
    category: "Plant",
    description: "A succulent plant species of the genus Aloe. An evergreen perennial, it originates from the Arabian Peninsula, but grows wild in tropical, semi-tropical, and arid climates around the world. Aloe vera has been used for medicinal and cosmetic purposes for thousands of years.",
    characteristics: [
      "Thick, fleshy leaves with serrated edges",
      "Yellow tubular flowers on tall stems",
      "Forms dense rosettes of leaves",
      "Can grow up to 60-100 cm tall"
    ],
    habitat: "Originally from the Arabian Peninsula, now cultivated worldwide in tropical and subtropical regions",
    uses: [
      "Skin care and wound healing",
      "Digestive health support",
      "Natural laxative",
      "Hair care treatments",
      "Anti-inflammatory properties"
    ],
    funFacts: [
      "Aloe vera has been used for medicinal purposes for over 6,000 years",
      "The plant can survive in dry conditions by storing water in its leaves",
      "There are over 500 species of Aloe, but Aloe vera is the most widely used"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🌿"
  },
  "Orangutan": {
    name: "Orangutan",
    scientificName: "Pongo pygmaeus",
    category: "Animal",
    description: "Orangutans are great apes native to Indonesia and Malaysia. Orangutans are critically endangered, with only about 104,700 Bornean orangutans and 13,846 Sumatran orangutans remaining in the wild. They are the world's largest tree-living mammals and play a crucial role in their forest ecosystems.",
    characteristics: [
      "Distinctive reddish-brown hair",
      "Long, powerful arms for swinging through trees",
      "Highly intelligent with complex tool use",
      "Solitary compared to other great apes"
    ],
    habitat: "Tropical rainforests of Borneo and Sumatra",
    uses: [
      "Seed dispersal in forest ecosystems",
      "Research in primate behavior and cognition",
      "Ecotourism in conservation areas"
    ],
    funFacts: [
      "Orangutan means 'person of the forest' in Malay",
      "They can live up to 30-40 years in the wild",
      "Orangutans share 97% of their DNA with humans"
    ],
    conservationStatus: "Critically Endangered",
    emoji: "🦧"
  },
  "Monarch Butterfly": {
    name: "Monarch Butterfly",
    scientificName: "Danaus plexippus",
    category: "Insect",
    description: "The monarch butterfly is a milkweed butterfly belonging to the family Nymphalidae. It may be the most familiar North American butterfly, and is considered an important pollinator species. Monarchs are famous for their spectacular annual migration, traveling thousands of miles between breeding and overwintering grounds.",
    characteristics: [
      "Bright orange wings with black veins and white spots",
      "Wingspan of 8.9-10.2 cm",
      "Undergo complete metamorphosis",
      "Toxic to predators due to milkweed consumption"
    ],
    habitat: "Meadows, fields, gardens, and other open areas with milkweed plants",
    uses: [
      "Pollination of wildflowers and crops",
      "Indicator species for ecosystem health",
      "Educational symbol for conservation"
    ],
    funFacts: [
      "Monarchs can fly up to 3,000 miles during migration",
      "They use the sun to navigate during their journey",
      "Their bright colors warn predators of their toxicity"
    ],
    conservationStatus: "Endangered",
    emoji: "🦋"
  },
  "Sunflower": {
    name: "Sunflower",
    scientificName: "Helianthus annuus",
    category: "Plant",
    description: "The common sunflower is a large annual forb of the genus Helianthus grown for its edible seeds and oil. They are distinguished by their large flower heads, which can reach over 30 cm in diameter. Sunflowers are native to North America and were first domesticated around 1000 BC.",
    characteristics: [
      "Large flower head that follows the sun (heliotropism)",
      "Tall stem that can reach 3 meters in height",
      "Edible seeds arranged in a spiral pattern",
      "Broad, rough leaves with serrated edges"
    ],
    habitat: "Native to North America, now cultivated worldwide",
    uses: [
      "Edible seeds and cooking oil production",
      "Ornamental gardening",
      "Livestock feed",
      "Biofuel production",
      "Phytoremediation of contaminated soils"
    ],
    funFacts: [
      "Sunflower seeds are technically achenes, not seeds",
      "The flower head is actually made up of hundreds of tiny flowers",
      "Sunflowers can help clean up radioactive soil"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🌻"
  },
  "Red Fox": {
    name: "Red Fox",
    scientificName: "Vulpes vulpes",
    category: "Animal",
    description: "The red fox is the largest of the true foxes and one of the most widely distributed members of the order Carnivora. It is listed as least concern by the IUCN due to its wide distribution and large population. The red fox is notable for its intelligence and adaptability.",
    characteristics: [
      "Rusty reddish fur with white underparts",
      "Bushy tail with white tip",
      "Pointed ears and narrow snout",
      "Excellent hearing and sense of smell"
    ],
    habitat: "Diverse habitats including forests, grasslands, mountains, and urban areas",
    uses: [
      "Pest control in agricultural areas",
      "Fur trade (historically significant)",
      "Research in wildlife management"
    ],
    funFacts: [
      "Red foxes can jump up to 2 meters high",
      "They have excellent night vision",
      "Foxes are known for their cunning behavior in folklore"
    ],
    conservationStatus: "Least Concern",
    emoji: "🦊"
  },
  "Ladybug": {
    name: "Ladybug",
    scientificName: "Coccinellidae",
    category: "Insect",
    description: "Ladybugs are small beetles that are often brightly colored with black spots on their wing covers. They are beneficial insects in many ecosystems because most species feed on aphids or other plant pests. Ladybugs are commonly used as a biological control agent in agriculture.",
    characteristics: [
      "Round, dome-shaped body",
      "Bright red, orange, or yellow elytra with black spots",
      "Six short legs",
      "Small head with short antennae"
    ],
    habitat: "Gardens, fields, forests, and other areas with aphid populations",
    uses: [
      "Biological pest control in agriculture",
      "Research in ecological studies",
      "Symbol of good luck in many cultures"
    ],
    funFacts: [
      "Ladybugs can secrete a foul-tasting fluid from their joints when threatened",
      "They can live up to 2-3 years",
      "A group of ladybugs is called a 'bloom' or 'loveliness'"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🐞"
  },
  "Rose": {
    name: "Rose",
    scientificName: "Rosa spp.",
    category: "Plant",
    description: "Roses are woody perennial flowering plants of the genus Rosa, in the family Rosaceae. They form a group of plants that can be erect shrubs, climbing, or trailing, with stems that are often armed with sharp prickles. Roses are best known as ornamental plants grown for their flowers.",
    characteristics: [
      "Woody stems with prickles",
      "Showy flowers with five petals (or multiples thereof)",
      "Fragrant blooms in various colors",
      "Compound leaves with serrated edges"
    ],
    habitat: "Cultivated worldwide as ornamental plants",
    uses: [
      "Ornamental gardening and landscaping",
      "Perfume and fragrance industry",
      "Food flavoring and garnish",
      "Traditional medicine",
      "Symbolism in art and culture"
    ],
    funFacts: [
      "Roses have been cultivated for over 5,000 years",
      "There are over 300 species and thousands of cultivars",
      "The rose was the favorite flower of Cleopatra"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🌹"
  },
  "Elephant": {
    name: "Elephant",
    scientificName: "Loxodonta africana",
    category: "Animal",
    description: "African elephants are the largest land animals on Earth. They are known for their intelligence, memory, and complex social structures. African elephants play a crucial role in their ecosystems as 'ecosystem engineers' due to their impact on vegetation and water sources.",
    characteristics: [
      "Large ears that help with thermoregulation",
      "Long trunk with over 40,000 muscles",
      "Tusks made of ivory (modified incisor teeth)",
      "Highly developed brains and complex social behaviors"
    ],
    habitat: "Savannas, forests, deserts, and marshes of sub-Saharan Africa",
    uses: [
      "Ecotourism in African countries",
      "Seed dispersal across large distances",
      "Creation of water sources for other species",
      "Research in animal intelligence and communication"
    ],
    funFacts: [
      "Elephants can recognize themselves in mirrors",
      "They have the longest gestation period of any mammal (22 months)",
      "An elephant's trunk has no bones but contains over 40,000 muscles"
    ],
    conservationStatus: "Critically Endangered",
    emoji: "🐘"
  },
  // Mock data for presentation
  "Mushroom": {
    name: "Mushroom",
    scientificName: "Agaricus bisporus",
    category: "Fungus",
    description: "A common mushroom found in temperate regions, widely cultivated for food. These mushrooms are rich in nutrients and have a pleasant, mild flavor.",
    characteristics: [
      "Typically white or brown cap with gills underneath",
      "Firm, white stem",
      "Mushroom-shaped fruiting body",
      "Grows in clusters in soil or compost"
    ],
    habitat: "Temperate regions, often cultivated in controlled environments",
    uses: [
      "Nutritious food source rich in vitamins and minerals",
      "Traditional medicine for various ailments",
      "Natural dye for textiles"
    ],
    funFacts: [
      "Mushrooms are more closely related to animals than plants",
      "They lack chlorophyll and absorb nutrients from their environment",
      "Some species can glow in the dark (bioluminescent)"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🍄"
  },
  "Lychee": {
    name: "Lychee",
    scientificName: "Litchi chinensis",
    category: "Plant",
    description: "A tropical fruit native to southern China, known for its distinctive red skin and sweet, fragrant flesh. Lychees are enjoyed fresh and used in various desserts.",
    characteristics: [
      "Rough, red outer shell",
      "Translucent white flesh surrounding a dark seed",
      "Sweet, floral flavor",
      "Small, round shape similar to a golf ball"
    ],
    habitat: "Tropical and subtropical regions of southern China",
    uses: [
      "Fresh fruit consumption",
      "Juice and wine production",
      "Traditional medicine for digestive health"
    ],
    funFacts: [
      "Lychees were a favorite of Chinese Emperor Tang Ming Huang",
      "The fruit is often used in Asian desserts and cocktails",
      "They must be eaten fresh as they don't store well"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🍒"
  },
  "Bamboo": {
    name: "Bamboo",
    scientificName: "Bambusoideae",
    category: "Plant",
    description: "A fast-growing perennial grass family member, known for its versatility and sustainability. Bamboo is used in construction, crafts, and as a food source.",
    characteristics: [
      "Hollow, woody stems that grow rapidly",
      "Evergreen leaves in clusters at branch ends",
      "Can grow several feet in a single day",
      "Extensive underground root system"
    ],
    habitat: "Tropical and subtropical regions, especially in Asia",
    uses: [
      "Construction material for buildings and furniture",
      "Food source (shoots and young leaves)",
      "Paper production and textiles",
      "Erosion control and landscaping"
    ],
    funFacts: [
      "Some bamboo species can grow up to 35 inches in a single day",
      "Bamboo is technically a grass, not a tree",
      "Pandas consume almost exclusively bamboo (up to 38 kg per day)"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🎍"
  },
  // Featured organisms data
  "Lion": {
    name: "Lion",
    scientificName: "Panthera leo",
    category: "Animal",
    description: "The lion is a large cat of the genus Panthera native to Africa and India. It has a muscular, deep-chested body, short, rounded head, round ears, and a hairy tuft at the end of its tail. It is usually more diurnal than other big cats, but when persecuted adapts to being active at night and at twilight.",
    characteristics: [
      "Males have a prominent mane, which is absent in females",
      "Powerful forequarters and strong jaws",
      "Social animals that live in groups called prides",
      "Excellent hunters with exceptional eyesight and hearing"
    ],
    habitat: "Savannas, grasslands, and open woodlands of sub-Saharan Africa",
    uses: [
      "Ecotourism and wildlife photography",
      "Cultural symbolism in many societies",
      "Research in animal behavior and ecology"
    ],
    funFacts: [
      "Lions are the only cats that live in groups called prides",
      "A lion's roar can be heard up to 5 miles away",
      "Female lions do most of the hunting for the pride"
    ],
    conservationStatus: "Vulnerable",
    emoji: "🦁"
  },
  "Shark": {
    name: "Shark",
    scientificName: "Selachimorpha",
    category: "Animal",
    description: "Sharks are a group of elasmobranch fish characterized by a cartilaginous skeleton, five to seven gill slits on the sides of the head, and pectoral fins that are not fused to the head. Modern sharks are classified within the clade Selachimorpha and are the sister group to the rays.",
    characteristics: [
      "Cartilaginous skeleton instead of bone",
      "Multiple rows of replaceable teeth",
      "Electroreceptors to detect prey",
      "Streamlined body for efficient swimming"
    ],
    habitat: "Saltwater environments worldwide, from shallow coastal waters to the deep sea",
    uses: [
      "Maintaining marine ecosystem balance as apex predators",
      "Medical research (shark cartilage and immune system)",
      "Ecotourism (shark diving experiences)"
    ],
    funFacts: [
      "Sharks have been around for over 400 million years",
      "Most sharks must keep swimming to breathe and stay alive",
      "Shark skin feels like sandpaper due to tiny tooth-like scales"
    ],
    conservationStatus: "Varies by species",
    emoji: "🦈"
  },
  "Amoeba": {
    name: "Amoeba",
    scientificName: "Amoeba proteus",
    category: "Microorganism",
    description: "Amoeba is a genus of single-celled eukaryotes that move by means of pseudopodia. They are found in a variety of aquatic environments, in soil, and as parasites. Amoebas are known for their ability to change shape and engulf food particles through phagocytosis.",
    characteristics: [
      "Single-celled organism with no fixed shape",
      "Moves using pseudopodia (false feet)",
      "Engulfs food through phagocytosis",
      "Contains a nucleus and other organelles"
    ],
    habitat: "Freshwater ponds, lakes, and streams with abundant organic matter",
    uses: [
      "Model organism in biological research",
      "Teaching tool in biology education",
      "Indicator of water quality in ecosystems"
    ],
    funFacts: [
      "Amoebas can change their shape constantly",
      "They can survive harsh conditions by forming cysts",
      "Some species can grow to be visible to the naked eye"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🦠"
  },
  "Paramecium": {
    name: "Paramecium",
    scientificName: "Paramecium caudatum",
    category: "Microorganism",
    description: "Paramecium is a genus of unicellular ciliates commonly studied in biology laboratories. These organisms are characterized by their slipper-like shape and the presence of cilia, which they use for locomotion and feeding. They are found in freshwater environments.",
    characteristics: [
      "Slipper-shaped single-celled organism",
      "Covered with tiny hair-like structures called cilia",
      "Has a large nucleus and a small nucleus",
      "Moves in a coordinated, gliding motion"
    ],
    habitat: "Freshwater ponds and streams rich in bacteria",
    uses: [
      "Model organism in cell biology research",
      "Educational tool for studying microorganisms",
      "Biological control of bacterial populations"
    ],
    funFacts: [
      "Paramecia can consume up to 5,000 bacteria per day",
      "They can reproduce both sexually and asexually",
      "Some species have symbiotic relationships with algae"
    ],
    conservationStatus: "Not Evaluated",
    emoji: "🔬"
  },
  "Dolphin": {
    name: "Dolphin",
    scientificName: "Delphinidae",
    category: "Animal",
    description: "Dolphins are highly intelligent marine mammals known for their playful behavior and complex social structures. They are closely related to whales and porpoises and are found worldwide, mostly in shallow seas of the continental shelves. Dolphins use echolocation to find prey and navigate.",
    characteristics: [
      "Streamlined body with a dorsal fin",
      "Highly developed brains and complex communication",
      "Use echolocation for navigation and hunting",
      "Live in social groups called pods"
    ],
    habitat: "Oceans and seas worldwide, with some species in rivers",
    uses: [
      "Marine ecosystem balance maintenance",
      "Research in animal intelligence and communication",
      "Tourism and educational programs"
    ],
    funFacts: [
      "Dolphins can recognize themselves in mirrors",
      "They never sleep deeply but rest one brain hemisphere at a time",
      "Dolphins have been known to help humans in distress"
    ],
    conservationStatus: "Varies by species",
    emoji: "🐬"
  }
};

const OrganismDetailsScreen = () => {
  const router = useRouter();
  const { organismName } = useLocalSearchParams();
  const [organismImage, setOrganismImage] = useState<string | null>(null);
  const [organism, setOrganism] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Fetch organism image and details
  useEffect(() => {
    const fetchData = async () => {
      if (!organismName) {
        setLoading(false);
        return;
      }
      
      try {
        // Fetch image
        const imageUrl = await fetchUnsplashImage(organismName as string);
        setOrganismImage(imageUrl);
        
        // Check if we have static data
        const staticData = organismDetails[organismName as string];
        if (staticData) {
          setOrganism(staticData);
        } else {
          // Fetch AI-generated details
          try {
            const { data, error } = await getOrganismDetails(organismName as string);
            if (error) {
              throw error;
            }
            
            if (data) {
              setOrganism(data);
            } else {
              // Fallback to default
              setOrganism({
                name: organismName || "Unknown Organism",
                scientificName: "Unknown species",
                category: "Organism",
                description: "Details for this organism are not available in our database yet. This organism was recently discovered or identified through our image recognition system.",
                characteristics: [
                  "More information will be added soon",
                  "Check back later for detailed information",
                  "You can contribute by adding notes about this organism"
                ],
                habitat: "Information not available",
                uses: [
                  "No known uses documented",
                  "Research in progress"
                ],
                funFacts: [
                  "We're constantly updating our database with new information",
                  "Your discoveries help us learn more about nature"
                ],
                conservationStatus: "Unknown",
                emoji: "❓"
              });
            }
          } catch (aiError) {
            console.error("Error fetching AI details:", aiError);
            // Fallback to default
            setOrganism({
              name: organismName || "Unknown Organism",
              scientificName: "Unknown species",
              category: "Organism",
              description: "Details for this organism are not available in our database yet. This organism was recently discovered or identified through our image recognition system.",
              characteristics: [
                "More information will be added soon",
                "Check back later for detailed information",
                "You can contribute by adding notes about this organism"
              ],
              habitat: "Information not available",
              uses: [
                "No known uses documented",
                "Research in progress"
              ],
              funFacts: [
                "We're constantly updating our database with new information",
                "Your discoveries help us learn more about nature"
              ],
              conservationStatus: "Unknown",
              emoji: "❓"
            });
          }
        }
      } catch (error) {
        console.error(`Error fetching data for ${organismName}:`, error);
        Alert.alert('Error', 'Failed to load organism details');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [organismName]);

  const handleTakeNotes = () => {
    // Navigate to notes screen with organism context
    router.push(`/screens/notes?organism=${encodeURIComponent(organism.name)}`);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Organism Details</Text>
          <View style={{ width: 30 }} />
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading organism details...</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Organism Details</Text>
        <View style={{ width: 30 }} />
      </View>

      {organism && (
        <View style={styles.heroSection}>
          {organismImage ? (
            <Image 
              source={{ uri: organismImage }} 
              style={styles.organismImage}
              resizeMode="cover"
              onError={(error) => console.log(`Failed to load image for ${organism.name}:`, error)}
            />
          ) : (
            <Text style={styles.organismEmoji}>{organism.emoji}</Text>
          )}
          <Text style={styles.organismName}>{organism.name}</Text>
          <Text style={styles.scientificName}>{organism.scientificName}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{organism.category}</Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.sectionText}>{organism.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Key Characteristics</Text>
        {organism.characteristics.map((characteristic: string, index: number) => (
          <View key={index} style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listItemText}>{characteristic}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Habitat</Text>
        <Text style={styles.sectionText}>{organism.habitat}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Uses & Benefits</Text>
        {organism.uses.map((use: string, index: number) => (
          <View key={index} style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listItemText}>{use}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fun Facts</Text>
        {organism.funFacts.map((fact: string, index: number) => (
          <View key={index} style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listItemText}>{fact}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conservation Status</Text>
        <View style={styles.conservationBadge}>
          <Text style={styles.conservationText}>{organism.conservationStatus}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.notesButton} onPress={handleTakeNotes}>
        <Text style={styles.notesButtonText}>Take Notes on {organism.name}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F8E9',
  },
  loadingText: {
    fontSize: 18,
    color: '#757575',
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
  heroSection: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  organismEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  organismImage: {
    width: '100%',
    height: 200,
    borderRadius: 15,
    marginBottom: 15,
  },
  organismName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 5,
  },
  scientificName: {
    fontSize: 18,
    color: '#757575',
    fontStyle: 'italic',
    marginBottom: 15,
  },
  categoryBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 15,
  },
  sectionText: {
    fontSize: 16,
    color: '#757575',
    lineHeight: 24,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 16,
    color: '#1B5E20',
    marginRight: 10,
    marginTop: 2,
  },
  listItemText: {
    fontSize: 16,
    color: '#757575',
    flex: 1,
    lineHeight: 24,
  },
  conservationBadge: {
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 15,
    alignSelf: 'flex-start',
  },
  conservationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF8F00',
  },
  notesButton: {
    backgroundColor: '#FFB74D',
    borderRadius: 15,
    padding: 15,
    margin: 20,
    alignItems: 'center',
  },
  notesButtonText: {
    color: '#1B5E20',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default OrganismDetailsScreen;