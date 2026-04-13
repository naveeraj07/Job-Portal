import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View ,Image} from 'react-native';
import { Button } from 'react-native';
import HelloWorld from './components/HelloWorld';
import ListTable from './components/ListTable';
import Login from './components/Login';
import Profile from './components/Profile';
import Dashboard from './components/Dashboard';
import Jobs from './components/Jobs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
function DrawerNavigation(){
  return(
    <Drawer.Navigator initialRouteName='Dashboard'>
      <Drawer.Screen name='Dashboard' component={Dashboard}/>
      <Drawer.Screen name='Jobs' component={Jobs}/>
      <Drawer.Screen name='Profile' component={Profile}/>
      
    </Drawer.Navigator>
  )
}
export default function App() {
  const users = [
  { id: "1", name: "naveen", age: 20 },
  { id: "2", name: "joseph", age: 21 },
  { id: "3", name: "jaiAkash", age: 22 },
  { id: "4", name: "rahul", age: 23 },
  { id: "5", name: "arun", age: 24 },
  { id: "6", name: "karthik", age: 25 },
  { id: "7", name: "vijay", age: 26 },
  { id: "8", name: "suresh", age: 27 },
  { id: "9", name: "priya", age: 22 },
  { id: "10", name: "anjali", age: 23 },
  { id: "11", name: "meena", age: 24 },
  { id: "12", name: "deepak", age: 28 },
  { id: "13", name: "rohit", age: 29 },
  { id: "14", name: "akash", age: 21 },
  { id: "15", name: "santhosh", age: 26 }
];
  return (
    
      <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown:false}}>
          <Stack.Screen name="Login" component={Login}/>
          <Stack.Screen name='App' component={DrawerNavigation}/>
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>

      
      
      
      
 
      
     
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    width: '100%',
     height: '100%'
  },
  text:{
    color:"red",
    backgroundColor:"yellow"
  }
});
