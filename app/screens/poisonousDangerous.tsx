import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fetchUnsplashImage } from '../services/unsplashService';

interface DangerousItem {
  name: string;
  danger: string;
  serial: string;
}

interface DangerousCategory {
  id: string;
  category: string;
  icon: string;
  color: string;
  items: DangerousItem[];
}

interface DangerousItem {
  name: string;
  danger: string;
  serial: string;
}

interface DangerousCategory {
  id: string;
  category: string;
  icon: string;
  color: string;
  items: DangerousItem[];
}

const PoisonousDangerousScreen = () => {
  const router = useRouter();
  const [itemImages, setItemImages] = useState<Record<string, string>>({});
  
  // Fetch images for dangerous items
  useEffect(() => {
    const fetchItemImages = async () => {
      const imageUrls: Record<string, string> = {};
      
      // Flatten all items to fetch images for each
      const allItems: {name: string, danger: string, serial: string, category: string}[] = dangerousItems.flatMap(category => 
        category.items.map(item => ({
          ...item,
          category: category.category
        }))
      );
      
      for (const item of allItems) {
        try {
          // Extract the scientific name for better search results
          const searchTerm = item.name.split(' (')[0];
          const imageUrl = await fetchUnsplashImage(searchTerm);
          if (imageUrl) {
            imageUrls[item.name] = imageUrl;
          }
        } catch (error) {
          console.error(`Error fetching image for ${item.name}:`, error);
        }
      }
      
      setItemImages(imageUrls);
    };
    
    fetchItemImages();
  }, []);
  
  // Data structure for the Poisonous & Dangerous collection
  const dangerousItems: DangerousCategory[] = [
    {
      id: 'plants',
      category: 'Poisonous Plants',
      icon: '🌿',
      color: '#81C784',
      items: [
        {
          name: 'Oleander (Nerium oleander)',
          danger: 'Extremely toxic if ingested; affects the heart.',
          serial: 'P-001'
        },
        {
          name: 'Deadly Nightshade (Atropa belladonna)',
          danger: 'Contains atropine; causes hallucinations and fatal poisoning.',
          serial: 'P-002'
        },
        {
          name: 'Castor Bean (Ricinus communis)',
          danger: 'Source of ricin, one of the most lethal natural toxins.',
          serial: 'P-003'
        },
        {
          name: 'Water Hemlock (Cicuta spp.)',
          danger: 'One of North America\'s most toxic plants.',
          serial: 'P-004'
        },
        {
          name: 'Rosary Pea (Abrus precatorius)',
          danger: 'Contains abrin, even more toxic than ricin.',
          serial: 'P-005'
        }
      ]
    },
    {
      id: 'animals',
      category: 'Dangerous Animals',
      icon: '🐍',
      color: '#FF8A65',
      items: [
        {
          name: 'King Cobra (Ophiophagus hannah)',
          danger: 'The world\'s longest venomous snake; neurotoxic venom.',
          serial: 'A-001'
        },
        {
          name: 'Box Jellyfish (Chironex fleckeri)',
          danger: 'Deadly stings; found in Indo-Pacific waters.',
          serial: 'A-002'
        },
        {
          name: 'Poison Dart Frog (Dendrobatidae family)',
          danger: 'Tiny but skin secretes powerful toxins.',
          serial: 'A-003'
        },
        {
          name: 'Stonefish (Synanceia)',
          danger: 'Venomous spines, camouflage in reefs; extremely painful sting.',
          serial: 'A-004'
        },
        {
          name: 'Blue-Ringed Octopus (Hapalochlaena)',
          danger: 'Small but deadly; venom can cause paralysis and death.',
          serial: 'A-005'
        }
      ]
    },
    {
      id: 'fungi',
      category: 'Poisonous Fungi',
      icon: '🍄',
      color: '#A1887F',
      items: [
        {
          name: 'Death Cap Mushroom (Amanita phalloides)',
          danger: 'Responsible for most mushroom poisoning deaths worldwide.',
          serial: 'F-001'
        },
        {
          name: 'Destroying Angel Mushroom (Amanita bisporigera)',
          danger: 'Another highly toxic Amanita species.',
          serial: 'F-002'
        }
      ]
    }
  ];

  const renderCategory = ({ item }: { item: DangerousCategory }) => (
    <View style={[styles.categoryContainer, { borderLeftColor: item.color }]}>
      <View style={styles.categoryHeader}>
        <Text style={styles.categoryIcon}>{item.icon}</Text>
        <Text style={styles.categoryTitle}>{item.category}</Text>
      </View>
      
      <View style={styles.itemsContainer}>
        {item.items.map((dangerItem: DangerousItem, index: number) => (
          <View key={index} style={styles.itemContainer}>
            {/* Serial Number */}
            <Text style={styles.serialNumber}>{dangerItem.serial}</Text>
            
            {/* Image */}
            <View style={styles.imageContainer}>
              {itemImages[dangerItem.name] ? (
                <Image 
                  source={{ uri: itemImages[dangerItem.name] }} 
                  style={styles.itemImage}
                  resizeMode="cover"
                  onError={(error: any) => console.log(`Failed to load image for ${dangerItem.name}:`, error)}
                />
              ) : (
                <View style={styles.placeholderImage}>
                  <Text style={styles.placeholderIcon}>
                    {item.id === 'plants' ? '🌿' : item.id === 'animals' ? '🐾' : '🍄'}
                  </Text>
                </View>
              )}
            </View>
            
            {/* Content */}
            <View style={styles.itemContent}>
              <Text style={styles.itemName}>{dangerItem.name}</Text>
              <Text style={styles.dangerDescription}>{dangerItem.danger}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Poisonous & Dangerous</Text>
        <View style={{ width: 30 }} />
      </View>
      
      <View style={styles.introContainer}>
        <Text style={styles.introEmoji}>⚠️</Text>
        <Text style={styles.introTitle}>Curated Collection</Text>
        <Text style={styles.introText}>
          These organisms are extremely dangerous. Understanding them helps us stay safe in nature.
        </Text>
      </View>
      
      <FlatList
        data={dangerousItems}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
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
    backgroundColor: '#FFF8E1', // Light amber for warning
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
  },
  categoryContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(236, 247, 233, 0.7)', // Very light green background
  },
  categoryIcon: {
    fontSize: 26,
    marginRight: 12,
    color: '#1B5E20',
  },
  categoryTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1B5E20',
  },
  itemsContainer: {
    padding: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 18,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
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
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 6,
  },
  dangerDescription: {
    fontSize: 14,
    color: '#E53935',
    lineHeight: 20,
    fontWeight: '500',
  },
});

export default PoisonousDangerousScreen;