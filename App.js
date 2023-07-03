import * as React from 'react';
import {Text, View, TextInput, Alert} from 'react-native';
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
import ErrorBoundary from 'react-native-error-boundary';
import OnboardingScreens from './components/OnboardingScreens';
import UserProfile from './components/ProfileSection/UserProfile';
import RoomInvitees from './components/RoomDetails/RoomInvitees';
import MyRoom from './components/RoomDetails/MyRoom';
import RoomInfo from './screens/Profile';
import BottomTab from './components/BottomTab';
import Trending from './components/Trending';
import {
  StateContext,
  DispatchContext,
  FloatingButtonBarProps,
  UpdateFloatingButtonBarProps,
} from './context';
import SearchRoom from './components/SearchScreens/SearchRoom';
import SearchUser from './components/SearchScreens/SearchUser';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Settings from './screens/Settings';
import UserInfo from './components/SearchScreens/UserInfo';
import FloatingButtonBar from './components/FloatingButtonBar';

function SettingsScreen() {
  const [username, setUsername] = React.useState('');
  React.useEffect(() => {
    AsyncStorage.getItem('username').then(value => {
      setUsername(value);
    });
  }, []);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
      }}>
      <Text style={{color: 'white'}}>Settings!</Text>
      <BottomTab />
      <Text style={{color: 'white'}}>{username}</Text>
    </View>
  );
}
function Home() {
  const tabBarVisibility = React.useContext(StateContext);
  return (
    <Tab.Navigator
      // eslint-disable-next-line react/no-unstable-nested-components
      tabBar={props =>
        tabBarVisibility ? (
          <FloatingTabBar {...props} />
        ) : (
          <FloatingButtonBar {...props} />
        )
      }
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="Rooms"
      backBehavior="initialRoute"
      tabBarPosition="bottom"
      detachInactiveScreens={true}>
      <Tab.Screen name="P2PRooms" component={P2PRoom} />
      <Tab.Screen name="Rooms" component={RoomList} />
      <Tab.Screen name="Profile" component={RoomInfo} />
    </Tab.Navigator>
  );
}

const Tab = createMaterialTopTabNavigator();
// const Tab = createBottomTabNavigator();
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
  const errorHandler = (error, stackTrace) => {
    Alert.alert(error.message, JSON.stringify(stackTrace));
  };

  const initialValue = false;
  function visibilityReducer(visibility, action) {
    switch (action.type) {
      case 'change': {
        return !visibility;
      }
      default: {
        throw Error('Unknown action: ' + action.type);
      }
    }
  }
  const [tabBarVisibility, dispatch] = React.useReducer(
    visibilityReducer,
    initialValue,
  );

  const [floatingButtonBarProps, updateFloatingButtonBarProps] =
    React.useReducer((props, action) => {
      if (action.type === 'change') {
        return {...props, ...action.payload};
      } else {
        throw Error('Unknown action: ' + action.type);
      }
    }, {});

  return (
    <ErrorBoundary onError={errorHandler}>
      <GestureHandlerRootView style={{flex: 1}}>
        <FloatingButtonBarProps.Provider value={floatingButtonBarProps}>
          <UpdateFloatingButtonBarProps.Provider
            value={updateFloatingButtonBarProps}>
            <StateContext.Provider value={tabBarVisibility}>
              <DispatchContext.Provider value={dispatch}>
                <NavigationContainer theme={myTheme}>
                  <Stack.Navigator
                    screenOptions={{headerShown: false}}
                    options={{gestureEnabled: true}}>
                    <Stack.Screen name="Login" component={Login} />
                    <Stack.Screen name="Home" component={Home} />
                    <Stack.Screen name="Settings" component={Settings} />
                    <Stack.Screen name="Profile" component={RoomInfo} />
                    <Stack.Screen name="MyRoom" component={MyRoom} />
                    <Stack.Screen name="SearchRoom" component={SearchRoom} />
                    <Stack.Screen name="SearchUser" component={SearchUser} />
                    {/* <Stack.Screen name="Trending" component={Trending} /> */}
                    <Stack.Screen name="UserProfile" component={UserProfile} />
                    <Stack.Screen name="UserInfo" component={UserInfo} />
                    {/* <Stack.Screen name="Room_Invites" component={RoomInvitees} /> */}
                    <Stack.Screen
                      name="Onboarding"
                      component={OnboardingScreens}
                    />
                    <Stack.Screen name="Room" component={Room} />
                  </Stack.Navigator>
                </NavigationContainer>
              </DispatchContext.Provider>
            </StateContext.Provider>
          </UpdateFloatingButtonBarProps.Provider>
        </FloatingButtonBarProps.Provider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}
