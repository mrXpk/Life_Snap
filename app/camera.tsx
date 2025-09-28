import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CameraScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.cameraView}>
        <Text style={styles.cameraPlaceholder}>📷 Camera View</Text>
      </View>
      
      <View style={styles.controls}>
        <TouchableOpacity style={styles.captureButton}>
          <Text style={styles.captureButtonText}>●</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  cameraView: {
    flex: 1,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraPlaceholder: {
    color: 'white',
    fontSize: 24,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#000',
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButtonText: {
    color: 'red',
    fontSize: 30,
  },
  cancelButton: {
    padding: 10,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 18,
  },
});