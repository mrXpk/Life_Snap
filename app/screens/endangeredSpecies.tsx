import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fetchUnsplashImage } from '../services/unsplashService';

interface EndangeredSpecies {
  name: string;
  threat: string;
  details: string;
  serial: string;
}

const EndangeredSpeciesScreen = () => {
  const router = useRouter();
  const [speciesImages, setSpeciesImages] = useState<Record<string, string>>({});
  
  // Fetch images for endangered species
  useEffect(() => {
    const fetchSpeciesImages = async () => {
      const imageUrls: Record<string, string> = {};
      
      for (const species of endangeredSpecies) {
        try {
          // Extract the scientific name for better search results
          const searchTerm = species.name.split(' (')[0];
          const imageUrl = await fetchUnsplashImage(searchTerm);
          if (imageUrl) {
            imageUrls[species.name] = imageUrl;
          }
        } catch (error) {
          console.error(`Error fetching image for ${species.name}:`, error);
        }
      }
      
      setSpeciesImages(imageUrls);
    };
    
    fetchSpeciesImages();
  }, []);
  
  // Data structure for Endangered Species
  const endangeredSpecies: EndangeredSpecies[] = [
    {
      name: 'Giant Panda (Ailuropoda melanoleuca)',
      threat: 'Icon of conservation efforts.',
      details: 'Native to south central China, giant pandas are dependent on bamboo for food. Conservation efforts have helped increase their population from around 1,000 in the late 1970s to over 1,800 today.',
      serial: 'ES-001'
    },
    {
      name: 'Snow Leopard (Panthera uncia)',
      threat: 'Rare mountain big cat.',
      details: 'Inhabiting the mountain ranges of Central and South Asia, snow leopards face threats from poaching and habitat loss. Estimated population is between 4,000-6,500 individuals.',
      serial: 'ES-002'
    },
    {
      name: 'Orangutan (Pongo pygmaeus & Pongo abelii)',
      threat: 'Critically endangered great apes.',
      details: 'Found only in Indonesia and Malaysia, orangutans are threatened by deforestation for palm oil plantations. Two species exist: Bornean and Sumatran orangutans.',
      serial: 'ES-003'
    },
    {
      name: 'Green Sea Turtle (Chelonia mydas)',
      threat: 'Threatened by habitat loss & plastic pollution.',
      details: 'One of the largest sea turtles, green sea turtles are threatened by coastal development, pollution, and accidental capture in fishing gear. They can live over 80 years.',
      serial: 'ES-004'
    },
    {
      name: 'Axolotl (Ambystoma mexicanum)',
      threat: 'Critically endangered amphibian from Mexico.',
      details: 'Known for their ability to regenerate limbs, axolotls are critically endangered in the wild due to urbanization and water pollution in their native Mexico City area.',
      serial: 'ES-005'
    }
  ];

  const renderSpecies = ({ item }: { item: EndangeredSpecies }) => (
    <View style={styles.itemContainer}>
      {/* Serial Number */}
      <Text style={styles.serialNumber}>{item.serial}</Text>
      
      {/* Image */}
      <View style={styles.imageContainer}>
        {speciesImages[item.name] ? (
          <Image 
            source={{ uri: speciesImages[item.name] }} 
            style={styles.itemImage}
            resizeMode="cover"
            onError={(error: any) => console.log(`Failed to load image for ${item.name}:`, error)}
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderIcon}>🐼</Text>
          </View>
        )}
      </View>
      
      {/* Content */}
      <View style={styles.itemContent}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.threatText}>{item.threat}</Text>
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
        <Text style={styles.title}>Endangered Species</Text>
        <View style={{ width: 30 }} />
      </View>
      
      <View style={styles.introContainer}>
        <Text style={styles.introEmoji}>🐼</Text>
        <Text style={styles.introTitle}>Vanishing Wonders of Our Planet</Text>
        <Text style={styles.introText}>
          These remarkable species face the threat of extinction. 
          Conservation efforts are crucial to protect Earth{`'`}s biodiversity for future generations.
        </Text>
      </View>
      
      <FlatList
        data={endangeredSpecies}
        renderItem={renderSpecies}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      />
      
      <View style={styles.conservationFooter}>
        <Text style={styles.conservationText}>
          Every species plays a vital role in our ecosystem. 
          Support conservation organizations and make sustainable choices to help protect these animals.
        </Text>
      </View>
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
    backgroundColor: '#FFEBEE', // Light red background for conservation warning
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
    paddingBottom: 20,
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
  threatText: {
    fontSize: 14,
    color: '#E53935',
    fontWeight: '600',
    marginBottom: 6,
    fontStyle: 'italic',
  },
  detailsText: {
    fontSize: 14,
    color: '#757575',
    lineHeight: 20,
  },
  conservationFooter: {
    backgroundColor: '#E3F2FD', // Light blue for conservation message
    margin: 20,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  conservationText: {
    fontSize: 14,
    color: '#1565C0',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 20,
  },
});

export default EndangeredSpeciesScreen;