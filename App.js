import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';


import Login from './components/Login';
import Profile from './components/Profile';
import Dashboard from './components/Dashboard';
import Appliedjobs from './components/Appliedjobs';


import { JobProvider } from './components/JobContext'; 

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();


function DrawerNavigation() {
  return (
    <Drawer.Navigator 
      initialRouteName='Dashboard'
      screenOptions={{
        drawerActiveTintColor: '#3B82F6',
        drawerLabelStyle: { fontWeight: '600' },
      }}
    >
      <Drawer.Screen name='Dashboard' component={Dashboard} />
      <Drawer.Screen name='Applied jobs' component={Appliedjobs} />
      <Drawer.Screen name='Profile' component={Profile} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    
    <JobProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name='App' component={DrawerNavigation} />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </JobProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%'
  }
});