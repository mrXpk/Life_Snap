import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fetchUnsplashImage } from '../services/unsplashService';

interface MedicinalPlant {
  name: string;
  benefit: string;
  description: string;
  serial: string;
}

const MedicinalPlantsScreen = () => {
  const router = useRouter();
  const [plantImages, setPlantImages] = useState<Record<string, string>>({});
  
  // Fetch images for medicinal plants
  useEffect(() => {
    const fetchPlantImages = async () => {
      const imageUrls: Record<string, string> = {};
      
      for (const plant of medicinalPlants) {
        try {
          // Extract the scientific name for better search results
          const searchTerm = plant.name.split(' (')[0];
          const imageUrl = await fetchUnsplashImage(searchTerm);
          if (imageUrl) {
            imageUrls[plant.name] = imageUrl;
          }
        } catch (error) {
          console.error(`Error fetching image for ${plant.name}:`, error);
        }
      }
      
      setPlantImages(imageUrls);
    };
    
    fetchPlantImages();
  }, []);
  
  // Data structure for Medicinal Plants
  const medicinalPlants: MedicinalPlant[] = [
    {
      name: 'Neem (Azadirachta indica)',
      benefit: 'Antibacterial, antifungal, used in traditional medicine.',
      description: 'A tree native to the Indian subcontinent, neem has been used in Ayurvedic medicine for over 4,000 years. All parts of the neem tree contain medicinal properties, with leaves, bark, and seeds being the most commonly used.',
      serial: 'MP-001'
    },
    {
      name: 'Tulsi / Holy Basil (Ocimum tenuiflorum)',
      benefit: 'Immunity booster, used in Ayurveda.',
      description: 'Considered sacred in Hinduism, tulsi is known as "The Queen of Herbs" in Ayurveda. It helps reduce stress, boost immunity, and treat respiratory disorders.',
      serial: 'MP-002'
    },
    {
      name: 'Aloe Vera (Aloe barbadensis miller)',
      benefit: 'Skin healing, burns, digestion aid.',
      description: 'A succulent plant with over 75 active compounds including vitamins, enzymes, and amino acids. The gel inside the leaves is widely used for skin treatments and digestive health.',
      serial: 'MP-003'
    },
    {
      name: 'Turmeric (Curcuma longa)',
      benefit: 'Anti-inflammatory, antioxidant, widely used in medicine & food.',
      description: 'A golden spice containing curcumin, a powerful anti-inflammatory compound. Used in traditional medicine and cooking, especially in Indian cuisine.',
      serial: 'MP-004'
    },
    {
      name: 'Ginseng (Panax ginseng)',
      benefit: 'Boosts energy, reduces stress, supports immunity.',
      description: 'A slow-growing plant with fleshy roots, ginseng is known for its adaptogenic properties. It helps the body resist stressors and maintain homeostasis.',
      serial: 'MP-005'
    }
  ];

  const renderPlant = ({ item, index }: { item: MedicinalPlant; index: number }) => (
    <View style={styles.itemContainer}>
      {/* Serial Number */}
      <Text style={styles.serialNumber}>{item.serial}</Text>
      
      {/* Image */}
      <View style={styles.imageContainer}>
        {plantImages[item.name] ? (
          <Image 
            source={{ uri: plantImages[item.name] }} 
            style={styles.itemImage}
            resizeMode="cover"
            onError={(error: any) => console.log(`Failed to load image for ${item.name}:`, error)}
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderIcon}>🌿</Text>
          </View>
        )}
      </View>
      
      {/* Content */}
      <View style={styles.itemContent}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.benefitText}>{item.benefit}</Text>
        <Text style={styles.descriptionText}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Medicinal Plants</Text>
        <View style={{ width: 30 }} />
      </View>
      
      <View style={styles.introContainer}>
        <Text style={styles.introEmoji}>🌿</Text>
        <Text style={styles.introTitle}>Healing Power of Nature</Text>
        <Text style={styles.introText}>
          Plants have been used for medicinal purposes for thousands of years. 
          These natural remedies offer gentle yet effective healing properties.
        </Text>
      </View>
      
      <FlatList
        data={medicinalPlants}
        renderItem={renderPlant}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9', // Lighter green background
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
    color: '#2E7D32', // Brand green
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B5E20', // Darker green
  },
  introContainer: {
    backgroundColor: '#E8F5E9', // Light green background
    margin: 20,
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  introEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  introTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 10,
  },
  introText: {
    fontSize: 15,
    color: '#5D4037',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
  contentContainer: {
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    alignItems: 'flex-start',
  },
  serialNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2E7D32',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 12,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  imageContainer: {
    marginRight: 12,
  },
  placeholderImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
  },
  placeholderIcon: {
    fontSize: 24,
    color: '#757575',
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 6,
  },
  benefitText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
    marginBottom: 6,
    fontStyle: 'italic',
  },
  descriptionText: {
    fontSize: 14,
    color: '#757575',
    lineHeight: 20,
  },
});

export default MedicinalPlantsScreen;