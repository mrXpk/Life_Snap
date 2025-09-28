import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Mock data for featured articles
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

export default function FeaturedArticlesScreen() {
  const router = useRouter();

  const openArticle = async (url: string) => {
    if (url && url !== '#') {
      await WebBrowser.openBrowserAsync(url);
    }
  };

  const renderArticle = ({ item }: { item: any }) => (
    <View style={styles.articleCard}>
      <Text style={styles.articleImage}>{item.image}</Text>
      <View style={styles.articleContent}>
        <Text style={styles.articleTitle}>{item.title}</Text>
        <Text style={styles.articleSource}>{item.source}</Text>
        <Text style={styles.articlePreview}>{item.preview}</Text>
        <TouchableOpacity 
          style={styles.readMoreButton}
          onPress={() => openArticle(item.link)}
        >
          <Text style={styles.readMoreText}>Read Full Article</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Featured Articles</Text>
        <View style={{ width: 20 }} />
      </View>
      
      <FlatList
        data={featuredArticles}
        renderItem={renderArticle}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.articlesList}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#E8F5E9',
  },
  backButton: {
    fontSize: 24,
    color: '#2E7D32',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  articlesList: {
    padding: 20,
  },
  articleCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: 'row',
  },
  articleImage: {
    fontSize: 32,
    marginRight: 15,
  },
  articleContent: {
    flex: 1,
  },
  articleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 5,
  },
  articleSource: {
    fontSize: 12,
    color: '#8D6E63',
    fontWeight: '600',
    marginBottom: 8,
  },
  articlePreview: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 15,
    lineHeight: 20,
  },
  readMoreButton: {
    backgroundColor: '#FFB74D',
    borderRadius: 15,
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignSelf: 'flex-start',
  },
  readMoreText: {
    color: '#1B5E20',
    fontSize: 14,
    fontWeight: '600',
  },
});