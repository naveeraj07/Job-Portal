import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, Image, ScrollView, 
  TouchableOpacity, SafeAreaView, ActivityIndicator, Alert, Platform 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Profile = ({ navigation }) => {
  const [profileImage, setProfileImage] = useState('https://ui-avatars.com/api/?name=Andrew&background=0D8ABC&color=fff&size=150');
  const [uploading, setUploading] = useState(false);

  const CLOUDINARY_URL = 'https://api.cloudinary.com/v1_1/do3zh5lbf/image/upload';
  const UPLOAD_PRESET = 'my_preset'; 

  useEffect(() => {
    const loadSavedImage = async () => {
      try {
        const savedUrl = await AsyncStorage.getItem('userProfileImage');
        if (savedUrl) setProfileImage(savedUrl);
      } catch (e) {
        console.log("Storage access blocked or empty.");
      }
    };
    loadSavedImage();
  }, []);

  const handlePickAndUpload = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Permission", "Gallery access is needed.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      try {
        setUploading(true);
        const resized = await ImageManipulator.manipulateAsync(
          result.assets[0].uri,
          [{ resize: { width: 500, height: 500 } }],
          { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
        );

        const data = new FormData();
        data.append('upload_preset', UPLOAD_PRESET);
        
        if (Platform.OS === 'web') {
          const response_blob = await fetch(resized.uri);
          const blob = await response_blob.blob();
          data.append('file', blob, 'profile.jpg');
        } else {
          data.append('file', { uri: resized.uri, type: 'image/jpeg', name: 'profile.jpg' });
        }

        const response = await fetch(CLOUDINARY_URL, { method: 'POST', body: data });
        const responseData = await response.json();

        if (response.ok) {
          const newUrl = responseData.secure_url;
          setProfileImage(newUrl);
          await AsyncStorage.setItem('userProfileImage', newUrl);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleLogout = async () => {
    const performLogout = async () => {
      try {
        await AsyncStorage.clear(); // Clears all session data
        if (navigation && navigation.canGoBack()) {
            navigation.popToTop(); // Go to the very first screen (usually Login/Welcome)
        } else {
            navigation.replace("Login"); // Ensure "Login" is defined in your App.js/Navigator
        }
      } catch (e) {
        // Fallback for web if navigation fails
        window.location.reload(); 
      }
    };

    if (Platform.OS === 'web') {
      if (confirm("Are you sure you want to log out?")) {
        await performLogout();
      }
    } else {
      Alert.alert("Logout", "Are you sure?", [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", onPress: performLogout, style: "destructive" }
      ]);
    }
  };

  const user = {
    name: "Andrew",
    title: "Frontend Developer",
    location: "Chennai, India",
    email: "Andrew@gmail.com",
    mobile: "9876543210",
    linkedin: "linkedin.com/in/andrew",
  };

  return (
    <SafeAreaView style={styles.rootContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          
          <View style={styles.header}>
            <TouchableOpacity onPress={handlePickAndUpload} disabled={uploading}>
              <View style={styles.avatarWrapper}>
                <Image 
                  source={{ uri: profileImage }} 
                  style={styles.avatar}
                  crossOrigin="anonymous" 
                />
                {uploading && (
                  <View style={styles.loaderOverlay}>
                    <ActivityIndicator size="large" color="#3B82F6" />
                  </View>
                )}
              </View>
              <View style={styles.editBadge}>
                <Text style={styles.editBadgeText}>{uploading ? '...' : 'EDIT'}</Text>
              </View>
            </TouchableOpacity>
            
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.title}>{user.title}</Text>
            <Text style={styles.location}>{user.location}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>📧 {user.email}</Text>
              <Text style={styles.infoText}>📱 {user.mobile}</Text>
              <Text style={styles.infoText}>🔗 {user.linkedin}</Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.actionButton, styles.primaryButton]}>
              <Text style={styles.primaryButtonText}>Upload Resume</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, styles.secondaryButton]} 
              onPress={() => navigation.navigate("Dashboard")}
            >
              <Text style={styles.secondaryButtonText}>Dashboard</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  rootContainer: { flex: 1, backgroundColor: '#F5F7FA' },
  contentContainer: { padding: 24 },
  header: { alignItems: 'center', marginBottom: 24, marginTop: 20 },
  avatarWrapper: { 
    position: 'relative', elevation: 8, shadowColor: '#000', 
    shadowOpacity: 0.3, shadowRadius: 5 
  },
  avatar: { width: 140, height: 140, borderRadius: 70, borderWidth: 4, borderColor: '#FFFFFF', backgroundColor: '#E2E8F0' },
  loaderOverlay: { 
    ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.7)', 
    borderRadius: 70, justifyContent: 'center', alignItems: 'center' 
  },
  editBadge: { 
    position: 'absolute', bottom: 8, right: 8, backgroundColor: '#3B82F6', 
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15, borderWidth: 2, borderColor: '#FFFFFF'
  },
  editBadgeText: { color: '#FFF', fontSize: 11, fontWeight: 'bold' },
  name: { fontSize: 26, fontWeight: 'bold', color: '#1E293B', marginTop: 15 },
  title: { fontSize: 17, color: '#3B82F6', fontWeight: '600' },
  location: { fontSize: 14, color: '#64748B', marginTop: 2 },
  section: { marginBottom: 24, marginTop: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E293B', marginBottom: 12 },
  infoCard: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 15, borderWidth: 1, borderColor: '#E2E8F0' },
  infoText: { fontSize: 15, color: '#475569', marginVertical: 6 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  actionButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginHorizontal: 5 },
  primaryButton: { backgroundColor: '#3B82F6' },
  primaryButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  secondaryButton: { backgroundColor: '#E2E8F0' },
  secondaryButtonText: { color: '#1E293B', fontWeight: 'bold' },
  logoutButton: { 
    marginTop: 20, backgroundColor: '#FEE2E2', paddingVertical: 14, 
    borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#EF4444' 
  },
  logoutButtonText: { color: '#EF4444', fontWeight: 'bold', fontSize: 16 },
});

export default Profile;