import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [location, setLocation] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(true);

  const toggleNotification = () => setNotifications(!notifications);
  const toggleLocation = () => setLocation(!location);
  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleAutoSave = () => setAutoSave(!autoSave);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Settings</Text>
      
      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Privacy Settings</Text>
          <Text style={styles.arrow}>›</Text>
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Security</Text>
          <Text style={styles.arrow}>›</Text>
        </View>
      </View>

      {/* Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Dark Mode</Text>
          <Switch
            trackColor={{ false: '#E0E0E0', true: '#FFB74D' }}
            thumbColor={darkMode ? '#FFD54F' : '#F5F5F5'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleDarkMode}
            value={darkMode}
          />
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Language</Text>
          <Text style={styles.settingValue}>English</Text>
        </View>
      </View>

      {/* Notifications Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Push Notifications</Text>
          <Switch
            trackColor={{ false: '#E0E0E0', true: '#FFB74D' }}
            thumbColor={notifications ? '#FFD54F' : '#F5F5F5'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleNotification}
            value={notifications}
          />
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Daily Reminder</Text>
          <Text style={styles.settingValue}>9:00 PM</Text>
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Discovery Alerts</Text>
          <Switch
            trackColor={{ false: '#E0E0E0', true: '#FFB74D' }}
            thumbColor={'#FFD54F'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={() => {}}
            value={true}
          />
        </View>
      </View>

      {/* Data & Privacy Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data & Privacy</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Location Access</Text>
          <Switch
            trackColor={{ false: '#E0E0E0', true: '#FFB74D' }}
            thumbColor={location ? '#FFD54F' : '#F5F5F5'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleLocation}
            value={location}
          />
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Auto-save Discoveries</Text>
          <Switch
            trackColor={{ false: '#E0E0E0', true: '#FFB74D' }}
            thumbColor={autoSave ? '#FFD54F' : '#F5F5F5'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleAutoSave}
            value={autoSave}
          />
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Version</Text>
          <Text style={styles.settingValue}>1.0.0</Text>
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Terms of Service</Text>
          <Text style={styles.arrow}>›</Text>
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Privacy Policy</Text>
          <Text style={styles.arrow}>›</Text>
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Help & Support</Text>
          <Text style={styles.arrow}>›</Text>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Clear Cache</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Reset Tutorial</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.dangerButton]}>
          <Text style={styles.dangerText}>Delete Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9', // Soft nature green
    padding: 20,
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32', // Brand green
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  section: {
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
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32', // Brand green
    marginBottom: 15,
    textTransform: 'uppercase',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  settingText: {
    fontSize: 16,
    color: '#333333', // Deep charcoal
  },
  settingValue: {
    fontSize: 16,
    color: '#757575', // Neutral gray
  },
  arrow: {
    fontSize: 20,
    color: '#757575', // Neutral gray
  },
  actionsContainer: {
    marginTop: 10,
  },
  actionButton: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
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
  actionText: {
    fontSize: 16,
    color: '#333333', // Deep charcoal
    fontWeight: '500',
  },
  dangerButton: {
    backgroundColor: '#FFB74D', // Fresh orange
  },
  dangerText: {
    color: '#1B5E20', // Darker green
    fontWeight: 'bold',
  },
});