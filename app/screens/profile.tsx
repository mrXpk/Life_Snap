import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getCurrentUser, getUserProfile, signOut, updateUserProfile } from '../services/supabaseService';

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');

  useFocusEffect(
    useCallback(() => {
      loadUserData();
    }, [])
  );

  const loadUserData = async () => {
    try {
      setLoading(true);
      // Get current user
      const { data: sessionData, error: sessionError } = await getCurrentUser();
      
      if (sessionError) {
        throw sessionError;
      }
      
      if (!sessionData?.session?.user) {
        router.replace('/screens/auth');
        return;
      }
      
      setUser(sessionData.session.user);
      setEmail(sessionData.session.user.email || '');
      
      // Get user profile
      const { data: profileData, error: profileError } = await getUserProfile(sessionData.session.user.id);
      
      if (profileError) {
        // If profile doesn't exist, create one
        setProfile(null);
        setFullName('');
        setUsername('');
      } else {
        setProfile(profileData);
        setFullName(profileData?.full_name || '');
        setUsername(profileData?.username || '');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load user data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    if (!user) return;
    
    try {
      setUpdating(true);
      
      const updates = {
        full_name: fullName,
        username: username,
        updated_at: new Date(),
      };
      
      const { data, error } = await updateUserProfile(user.id, updates);
      
      if (error) {
        throw error;
      }
      
      Alert.alert('Success', 'Profile updated successfully');
      loadUserData(); // Refresh data
    } catch (error) {
      Alert.alert('Error', (error as Error).message || 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const { error } = await signOut();
      
      if (error) {
        throw error;
      }
      
      router.replace('/screens/auth');
    } catch (error) {
      Alert.alert('Error', (error as Error).message || 'Failed to sign out');
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>
      
      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>{user?.email?.charAt(0).toUpperCase() || 'U'}</Text>
        </View>
        
        <Text style={styles.email}>{user?.email}</Text>
      </View>
      
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholder="Enter your username"
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={email}
            editable={false}
          />
        </View>
        
        <TouchableOpacity 
          style={[styles.updateButton, updating && styles.disabledButton]} 
          onPress={handleUpdateProfile}
          disabled={updating}
        >
          <Text style={styles.updateButtonText}>
            {updating ? 'Updating...' : 'Update Profile'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.signOutButton} 
          onPress={handleSignOut}
        >
          <Text style={styles.signOutButtonText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
  },
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#F1F8E9',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1B5E20',
  },
  loadingText: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 18,
    color: '#757575',
  },
  profileCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2E7D32',
  },
  email: {
    fontSize: 18,
    color: '#1B5E20',
    fontWeight: '600',
  },
  formContainer: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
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
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B5E20',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  disabledInput: {
    backgroundColor: '#F5F5F5',
    opacity: 0.7,
  },
  updateButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    opacity: 0.7,
  },
  updateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  actionsContainer: {
    padding: 20,
    alignItems: 'center',
  },
  signOutButton: {
    backgroundColor: '#E53935',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '100%',
  },
  signOutButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
});