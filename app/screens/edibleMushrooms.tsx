import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fetchUnsplashImage } from '../services/unsplashService';

interface EdibleMushroom {
  name: string;
  description: string;
  details: string;
  serial: string;
}

const EdibleMushroomsScreen = () => {
  const router = useRouter();
  const [mushroomImages, setMushroomImages] = useState<Record<string, string>>({});
  
  // Fetch images for edible mushrooms
  useEffect(() => {
    const fetchMushroomImages = async () => {
      const imageUrls: Record<string, string> = {};
      
      for (const mushroom of edibleMushrooms) {
        try {
          // Extract the scientific name for better search results
          const searchTerm = mushroom.name.split(' (')[0];
          const imageUrl = await fetchUnsplashImage(searchTerm);
          if (imageUrl) {
            imageUrls[mushroom.name] = imageUrl;
          }
        } catch (error) {
          console.error(`Error fetching image for ${mushroom.name}:`, error);
        }
      }
      
      setMushroomImages(imageUrls);
    };
    
    fetchMushroomImages();
  }, []);
  
  // Data structure for Edible Mushrooms
  const edibleMushrooms: EdibleMushroom[] = [
    {
      name: 'Button Mushroom (Agaricus bisporus)',
      description: 'Commonly eaten worldwide, mild flavor.',
      details: 'The most widely cultivated mushroom in the world. Available fresh or canned, these mushrooms have a mild flavor and smooth texture.',
      serial: 'EM-001'
    },
    {
      name: 'Shiitake Mushroom (Lentinula edodes)',
      description: 'Rich in umami, boosts immunity.',
      details: 'Originating from East Asia, shiitake mushrooms have a rich, savory flavor. They contain lentinan, a compound that may boost immune system function.',
      serial: 'EM-002'
    },
    {
      name: 'Oyster Mushroom (Pleurotus ostreatus)',
      description: 'Fast-growing, nutritious, mild taste.',
      details: 'Named for their shell-like appearance, oyster mushrooms grow rapidly on dead wood. They are high in protein, fiber, and various vitamins and minerals.',
      serial: 'EM-003'
    },
    {
      name: 'Chanterelle Mushroom (Cantharellus cibarius)',
      description: 'Delicate flavor, high in vitamins.',
      details: 'These funnel-shaped mushrooms have a distinctive fruity aroma and slightly peppery taste. They are rich in vitamin D and contain powerful antioxidants.',
      serial: 'EM-004'
    },
    {
      name: 'Porcini Mushroom (Boletus edulis)',
      description: 'Gourmet mushroom, nutty and earthy taste.',
      details: 'Highly prized in Italian cuisine, porcini mushrooms have a rich, nutty flavor. They are often dried and used to add depth to soups and sauces.',
      serial: 'EM-005'
    }
  ];

  const renderMushroom = ({ item }: { item: EdibleMushroom }) => (
    <View style={styles.itemContainer}>
      {/* Serial Number */}
      <Text style={styles.serialNumber}>{item.serial}</Text>
      
      {/* Image */}
      <View style={styles.imageContainer}>
        {mushroomImages[item.name] ? (
          <Image 
            source={{ uri: mushroomImages[item.name] }} 
            style={styles.itemImage}
            resizeMode="cover"
            onError={(error: any) => console.log(`Failed to load image for ${item.name}:`, error)}
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderIcon}>🍄</Text>
          </View>
        )}
      </View>
      
      {/* Content */}
      <View style={styles.itemContent}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.descriptionText}>{item.description}</Text>
        <Text style={styles.detailsText}>{item.details}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Edible Mushrooms</Text>
        <View style={{ width: 30 }} />
      </View>
      
      <View style={styles.introContainer}>
        <Text style={styles.introEmoji}>🍄</Text>
        <Text style={styles.introTitle}>Culinary Delights from the Forest</Text>
        <Text style={styles.introText}>
          Edible mushrooms offer unique flavors and textures to culinary creations. 
          Rich in nutrients and low in calories, they{`'`}re a healthy addition to any diet.
        </Text>
      </View>
      
      <FlatList
        data={edibleMushrooms}
        renderItem={renderMushroom}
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
    backgroundColor: '#FFF8E1', // Light amber background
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
  descriptionText: {
    fontSize: 14,
    color: '#FF8A65',
    fontWeight: '600',
    marginBottom: 6,
    fontStyle: 'italic',
  },
  detailsText: {
    fontSize: 14,
    color: '#757575',
    lineHeight: 20,
  },
});

export default EdibleMushroomsScreen;