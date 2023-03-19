import * as React from 'react';
import {Text, View, TextInput} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Room from './screens/Room';
import RoomList from './screens/RoomList';
import FloatingTabBar from './components/FloatingTabBar';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import P2PRoom from './screens/P2PRoom';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Login from './screens/Login';

function SettingsScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
      }}>
      <Text style={{color: 'black'}}>Settings!</Text>
      <TextInput
        style={{borderWidth: 1, height: 40, width: 200, color: 'black'}}
        placeholder="user"
        placeholderTextColor="#000"
        defaultValue="user"
        onChangeText={text => AsyncStorage.setItem('userType', text)}
      />
    </View>
  );
}
function Home() {
  return (
    <Tab.Navigator
      // eslint-disable-next-line react/no-unstable-nested-components
      tabBar={props => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tab.Screen name="P2PRooms" component={P2PRoom} />
      <Tab.Screen name="Rooms" component={RoomList} />
      <Tab.Screen name="Profile" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const myTheme = {
  dark: true,
  colors: {
    primary: '#5855D6',
    background: '#000',
    card: '#fff',
    text: '#fff',
    border: '#FFF',
    notification: '#fff',
  },
};

export default function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <NavigationContainer theme={myTheme}>
        <Stack.Navigator
          screenOptions={{headerShown: false}}
          options={{gestureEnabled: true}}>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Room" component={Room} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
