import axios from 'axios';
import React, { useState } from 'react';
import AsyncStorage  from '@react-native-async-storage/async-storage';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  SafeAreaView, // 1. Import SafeAreaView
  Alert
} from 'react-native';

const Login = ({navigation}) => {
  const [user, setUser] = useState({email:"",password:""});

  const handleLogin = async () => {
    console.log(user);
  
  if (!user.email || !user.password) {
    Alert.alert("Error", "Please enter email and password");
    return;
  }

  try {
    const response = await axios.post(
      "https://reqres.in/api/login",
      user,
      {
    headers: {
      "x-api-key": "reqres_3738ae489db54024a314e72379385515"
    }
  }
    );
    const user_token = response.data.token;
    await AsyncStorage.setItem("token",user_token);
    

    if (response.status === 200) {
      navigation.navigate("App");
    }

  } catch (error) {
    
    if (Platform.OS === "web") {
      alert("Invalid email or password");
    } else {
      Alert.alert("Login Failed", "Invalid email or password");
    }
  }
};

  return (
    /* 2. Wrap everything in a SafeAreaView */
    <SafeAreaView style={styles.rootContainer}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Log in to find your dream job</Text>
        </View>

        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email Address"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={user.email}
            onChangeText={(text)=>setUser({...user,email:text})}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#888"
            secureTextEntry
            value={user.password}
            onChangeText={(text)=>setUser({...user,password:text})}
          />

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.signupText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // 3. Add styles for the new root container
  rootContainer: {
    flex: 1,
    backgroundColor: '#F5F7FA', 
  },
  container: {
    flex: 1,
    // backgroundColor removed from here, it's now handled by rootContainer
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  headerContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
  },
  formContainer: {
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    fontSize: 16,
    color: '#1E293B',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  footerText: {
    color: '#64748B',
    fontSize: 14,
  },
  signupText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default Login;