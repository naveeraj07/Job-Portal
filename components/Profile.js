import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, Image, ScrollView, TextInput,
  TouchableOpacity, SafeAreaView, ActivityIndicator, Alert, Platform, Linking 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import * as DocumentPicker from 'expo-document-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Profile = ({ navigation }) => {
  const [profileImage, setProfileImage] = useState('https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff&size=150');
  const [resumeUrl, setResumeUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [resuming, setResuming] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: "Andrew",
    title: "Frontend Developer",
    location: "Chennai, India",
    email: "Andrew@gmail.com",
    mobile: "9876543210",
    linkedin: "linkedin.com/in/andrew",
  });

  const CLOUDINARY_URL = 'https://api.cloudinary.com/v1_1/do3zh5lbf/auto/upload';
  const UPLOAD_PRESET = 'my_preset'; 

  useEffect(() => {
    const loadSavedData = async () => {
      try {
        const savedImg = await AsyncStorage.getItem('userProfileImage');
        const savedResume = await AsyncStorage.getItem('userResumeUrl');
        const savedUser = await AsyncStorage.getItem('userData');
        
        if (savedImg) setProfileImage(savedImg);
        if (savedResume) setResumeUrl(savedResume);
        if (savedUser) setUserData(JSON.parse(savedUser));
      } catch (e) {
        console.log("Storage error.");
      }
    };
    loadSavedData();
  }, []);

  const handleSaveInfo = async () => {
    try {
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      setIsEditing(false);
      if (Platform.OS !== 'web') Alert.alert("Success", "Profile updated!");
    } catch (e) {
      console.error("Failed to save data");
    }
  };

  const handleLogout = () => {
    const logoutAction =  () => {
      navigation.replace("Login");
    };

    if (Platform.OS === 'web') {
      if (confirm("Are you sure you want to logout?")) logoutAction();
    } else {
      Alert.alert("Logout", "Are you sure you want to logout?", [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", onPress: logoutAction, style: "destructive" }
      ]);
    }
  };

  
  const handleResumeUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: ['application/pdf'] });
      if (!result.canceled) {
        setResuming(true);
        const file = result.assets[0];
        const data = new FormData();
        data.append('upload_preset', UPLOAD_PRESET);
        if (Platform.OS === 'web') {
          const res = await fetch(file.uri);
          const blob = await res.blob();
          data.append('file', blob, file.name);
        } else {
          data.append('file', { uri: file.uri, type: file.mimeType || 'application/pdf', name: file.name });
        }
        const response = await fetch(CLOUDINARY_URL, { method: 'POST', body: data });
        const resData = await response.json();
        if (response.ok) {
          setResumeUrl(resData.secure_url);
          await AsyncStorage.setItem('userResumeUrl', resData.secure_url);
        }
      }
    } catch (e) { console.error(e); } finally { setResuming(false); }
  };

  const handlePickAndUpload = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.7 });
    if (!result.canceled) {
      setUploading(true);
      try {
        const resized = await ImageManipulator.manipulateAsync(result.assets[0].uri, [{ resize: { width: 400, height: 400 } }], { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG });
        const data = new FormData();
        data.append('upload_preset', UPLOAD_PRESET);
        if (Platform.OS === 'web') {
          const res = await fetch(resized.uri);
          const blob = await res.blob();
          data.append('file', blob, 'profile.jpg');
        } else {
          data.append('file', { uri: resized.uri, type: 'image/jpeg', name: 'profile.jpg' });
        }
        const response = await fetch(CLOUDINARY_URL, { method: 'POST', body: data });
        const resData = await response.json();
        if (response.ok) {
          setProfileImage(resData.secure_url);
          await AsyncStorage.setItem('userProfileImage', resData.secure_url);
        }
      } catch (e) { console.error(e); } finally { setUploading(false); }
    }
  };

  return (
    <SafeAreaView style={styles.rootContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          
          
          <View style={styles.header}>
            <TouchableOpacity onPress={handlePickAndUpload} disabled={uploading}>
              <View style={styles.avatarWrapper}>
                <Image source={{ uri: profileImage }} style={styles.avatar} />
                {uploading && <View style={styles.loaderOverlay}><ActivityIndicator color="#3B82F6" /></View>}
              </View>
              <View style={styles.editBadge}><Text style={styles.editBadgeText}>PHOTO</Text></View>
            </TouchableOpacity>

            {isEditing ? (
              <View style={styles.editHeaderFields}>
                <TextInput 
                  style={styles.input} 
                  value={userData.name} 
                  onChangeText={(t) => setUserData({...userData, name: t})} 
                  placeholder="Full Name"
                />
                <TextInput 
                  style={styles.input} 
                  value={userData.title} 
                  onChangeText={(t) => setUserData({...userData, title: t})} 
                  placeholder="Professional Title"
                />
              </View>
            ) : (
              <>
                <Text style={styles.name}>{userData.name}</Text>
                <Text style={styles.titleText}>{userData.title}</Text>
                <Text style={styles.location}>{userData.location}</Text>
              </>
            )}
          </View>

          
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Contact Information</Text>
              <TouchableOpacity onPress={isEditing ? handleSaveInfo : () => setIsEditing(true)}>
                <Text style={styles.editBtnText}>{isEditing ? "SAVE" : "EDIT INFO"}</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.infoCard}>
              {isEditing ? (
                <>
                  <TextInput style={styles.input} value={userData.email} onChangeText={(t) => setUserData({...userData, email: t})} placeholder="Email"/>
                  <TextInput style={styles.input} value={userData.mobile} onChangeText={(t) => setUserData({...userData, mobile: t})} placeholder="Mobile"/>
                  <TextInput style={styles.input} value={userData.location} onChangeText={(t) => setUserData({...userData, location: t})} placeholder="Location"/>
                  <TextInput style={styles.input} value={userData.linkedin} onChangeText={(t) => setUserData({...userData, linkedin: t})} placeholder="LinkedIn URL"/>
                </>
              ) : (
                <>
                  <Text style={styles.infoText}>📧 {userData.email}</Text>
                  <Text style={styles.infoText}>📱 {userData.mobile}</Text>
                  <Text style={styles.infoText}>🔗 {userData.linkedin}</Text>
                </>
              )}
            </View>
          </View>

          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resume / CV</Text>
            <View style={styles.infoCard}>
                {resumeUrl ? (
                    <View style={styles.resumeRow}>
                        <Text style={styles.resumeStatus}>✅ Resume Uploaded</Text>
                        <TouchableOpacity onPress={() => Linking.openURL(resumeUrl)}>
                            <Text style={styles.viewLink}>View PDF</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <Text style={styles.infoText}>No resume uploaded yet.</Text>
                )}
            </View>
          </View>

          
          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.actionButton, styles.primaryButton]} onPress={handleResumeUpload} disabled={resuming}>
              {resuming ? <ActivityIndicator color="#FFF"/> : <Text style={styles.primaryButtonText}>Upload Resume</Text>}
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={() => navigation.navigate("Dashboard")}>
              <Text style={styles.secondaryButtonText}>Dashboard</Text>
            </TouchableOpacity>
          </View>

          
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Logout Account</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  rootContainer: { flex: 1, backgroundColor: '#F8FAFC' },
  contentContainer: { padding: 24 },
  header: { alignItems: 'center', marginBottom: 25 },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 3, borderColor: '#FFF' },
  loaderOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.7)', borderRadius: 60, justifyContent: 'center', alignItems: 'center' },
  editBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#3B82F6', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  editBadgeText: { color: '#FFF', fontSize: 9, fontWeight: 'bold' },
  name: { fontSize: 26, fontWeight: 'bold', color: '#1E293B', marginTop: 10 },
  titleText: { fontSize: 16, color: '#3B82F6', fontWeight: '600' },
  location: { fontSize: 13, color: '#64748B' },
  section: { marginBottom: 25 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E293B' },
  editBtnText: { color: '#3B82F6', fontWeight: '700', fontSize: 13 },
  infoCard: { backgroundColor: '#FFF', padding: 18, borderRadius: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  infoText: { fontSize: 15, color: '#475569', marginVertical: 4 },
  input: { borderBottomWidth: 1, borderBottomColor: '#CBD5E1', paddingVertical: 6, marginBottom: 12, fontSize: 15, color: '#1E293B', width: 250 },
  editHeaderFields: { alignItems: 'center', marginTop: 10 },
  resumeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  resumeStatus: { color: '#059669', fontWeight: '700' },
  viewLink: { color: '#3B82F6', textDecorationLine: 'underline', fontWeight: 'bold' },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  actionButton: { flex: 1, paddingVertical: 15, borderRadius: 12, alignItems: 'center', marginHorizontal: 5 },
  primaryButton: { backgroundColor: '#3B82F6' },
  primaryButtonText: { color: '#FFF', fontWeight: 'bold' },
  secondaryButton: { backgroundColor: '#E2E8F0' },
  secondaryButtonText: { color: '#1E293B', fontWeight: 'bold' },
  logoutButton: { 
    marginTop: 30, 
    backgroundColor: '#FFF1F2', 
    paddingVertical: 15, 
    borderRadius: 12, 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: '#FDA4AF' 
  },
  logoutButtonText: { color: '#E11D48', fontWeight: 'bold', fontSize: 16 },
});

export default Profile;