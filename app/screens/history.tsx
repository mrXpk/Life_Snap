import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function HistoryScreen() {
  // Mock data for history items
  const historyData = [
    { id: '1', name: 'Oak Tree', date: '2025-09-25', image: '🌳' },
    { id: '2', name: 'Robin', date: '2025-09-20', image: '🐦' },
    { id: '3', name: 'Daisy', date: '2025-09-18', image: '🌼' },
    { id: '4', name: 'Mushroom', date: '2025-09-15', image: '🍄' },
  ];

  const renderHistoryItem = ({ item }: { item: typeof historyData[0] }) => (
    <View style={styles.historyItem}>
      <Text style={styles.itemImage}>{item.image}</Text>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDate}>{item.date}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>History</Text>
      <Text style={styles.subtitle}>Your recent identifications</Text>
      
      <FlatList
        data={historyData}
        renderItem={renderHistoryItem}
        keyExtractor={item => item.id}
        style={styles.historyList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9', // Soft nature green
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32', // Brand green
    marginBottom: 5,
    marginTop: 40,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 16,
    color: '#757575', // Neutral gray
    marginBottom: 20,
  },
  historyList: {
    flex: 1,
  },
  historyItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2.22,
    elevation: 3,
  },
  itemImage: {
    fontSize: 30,
    marginRight: 15,
    color: '#333333', // Deep charcoal
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333', // Deep charcoal
    marginBottom: 5,
  },
  itemDate: {
    fontSize: 14,
    color: '#757575', // Neutral gray
  },
});