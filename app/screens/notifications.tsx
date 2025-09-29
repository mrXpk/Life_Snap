import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'discovery' | 'reminder' | 'achievement' | 'update';
}

export default function NotificationsScreen() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [discoveryAlerts, setDiscoveryAlerts] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'New Discovery Unlocked',
      message: 'You\'ve discovered your first mushroom! Check out the details.',
      time: '2 hours ago',
      read: false,
      type: 'discovery'
    },
    {
      id: '2',
      title: 'Daily Reminder',
      message: 'Don\'t forget to explore nature today!',
      time: '1 day ago',
      read: true,
      type: 'reminder'
    },
    {
      id: '3',
      title: 'Achievement Unlocked',
      message: 'Congratulations! You\'ve made 10 discoveries this week.',
      time: '2 days ago',
      read: true,
      type: 'achievement'
    },
    {
      id: '4',
      title: 'App Update',
      message: 'New features available! Update to version 1.2.0 for improvements.',
      time: '3 days ago',
      read: true,
      type: 'update'
    },
    {
      id: '5',
      title: 'Rare Species Alert',
      message: 'A rare butterfly was spotted near your location.',
      time: '1 week ago',
      read: true,
      type: 'discovery'
    }
  ]);

  const toggleNotification = (id: string) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: !notification.read } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'discovery': return '🔍';
      case 'reminder': return '⏰';
      case 'achievement': return '🏆';
      case 'update': return '📱';
      default: return '🔔';
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity 
      style={[styles.notificationCard, !item.read && styles.unreadNotification]}
      onPress={() => toggleNotification(item.id)}
    >
      <View style={styles.notificationIcon}>
        <Text style={styles.iconText}>{getIconForType(item.type)}</Text>
      </View>
      <View style={styles.notificationContent}>
        <Text style={[styles.notificationTitle, !item.read && styles.unreadTitle]}>{item.title}</Text>
        <Text style={styles.notificationMessage}>{item.message}</Text>
        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Notification Settings */}
      <View style={styles.settingsSection}>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Enable Notifications</Text>
          <Switch
            trackColor={{ false: '#E0E0E0', true: '#FFB74D' }}
            thumbColor={notificationsEnabled ? '#FFD54F' : '#F5F5F5'}
            onValueChange={setNotificationsEnabled}
            value={notificationsEnabled}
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
            thumbColor={discoveryAlerts ? '#FFD54F' : '#F5F5F5'}
            onValueChange={setDiscoveryAlerts}
            value={discoveryAlerts}
          />
        </View>
      </View>

      {/* Notification Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={markAllAsRead}>
          <Text style={styles.actionText}>Mark All as Read</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={clearAllNotifications}>
          <Text style={styles.actionText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* Notifications List */}
      <ScrollView style={styles.notificationsContainer} showsVerticalScrollIndicator={false}>
        {notifications.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No notifications yet</Text>
            <Text style={styles.emptyStateSubtext}>We'll notify you when something important happens</Text>
          </View>
        ) : (
          notifications.map(notification => renderNotification({ item: notification }))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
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
  settingsSection: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    margin: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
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
    color: '#333333',
  },
  settingValue: {
    fontSize: 16,
    color: '#757575',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    padding: 10,
    flex: 0.48,
    alignItems: 'center',
  },
  actionText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  notificationsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  notificationCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#FFB74D',
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 20,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#757575',
    marginBottom: 5,
  },
  unreadTitle: {
    color: '#1B5E20',
    fontWeight: '700',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 5,
    lineHeight: 20,
  },
  notificationTime: {
    fontSize: 12,
    color: '#9E9E9E',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#757575',
    marginBottom: 10,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9E9E9E',
    textAlign: 'center',
  },
});