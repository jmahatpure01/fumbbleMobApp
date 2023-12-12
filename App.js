import * as React from 'react';
import {Text, View, TextInput, Alert} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Room from './screens/Room';
import RoomList from './screens/RoomList';
import FloatingTabBar from './components/FloatingTabBar';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import P2PRoom from './screens/P2PRoom';
import Login from './screens/Login';
import ErrorBoundary from 'react-native-error-boundary';
import OnboardingScreens from './components/OnboardingScreens';
import UserProfile from './components/ProfileSection/UserProfile';
import RoomInvitees from './components/RoomDetails/RoomInvitees';
import MyRoom from './components/RoomDetails/MyRoom';
import Profile from './screens/Profile';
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
import SplashScreen from 'react-native-splash-screen';
import TakePictures from './screens/TakePictures';
import RNScreenshotPrevent, {
  addListener,
} from 'react-native-screenshot-prevent';
import RecordVideo from './screens/RecordVideo';
import Reels from './screens/Reels';
import SaveReels from './components/BottomTab/SaveReels';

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
      {/* <Tab.Screen name="P2PRooms" component={P2PRoom} /> */}
      <Tab.Screen name="Reels" component={Reels} />
      <Tab.Screen name="Rooms" component={RoomList} />
      <Tab.Screen name="Profile" component={Profile} />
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

  React.useEffect(() => {
    SplashScreen.hide();
    /* (IOS, Android) for android might be the only step to get secureView
     * on IOS enables blurry view when app goes into inactive state
     */
    RNScreenshotPrevent.enabled(true);

    /* (IOS) enableSecureView for IOS13+
     * creates a hidden secureTextField which prevents Application UI capture on screenshots
     */
    if (!__DEV__) RNScreenshotPrevent.enableSecureView();
  }, []);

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
                    <Stack.Screen
                      name="TakePictures"
                      component={TakePictures}
                    />
                    <Stack.Screen name="Settings" component={Settings} />
                    <Stack.Screen name="Profile" component={Profile} />
                    <Stack.Screen name="MyRoom" component={MyRoom} />
                    <Stack.Screen name="SearchRoom" component={SearchRoom} />
                    <Stack.Screen name="SearchUser" component={SearchUser} />
                    {/* <Stack.Screen name="Trending" component={Trending} /> */}
                    <Stack.Screen name="UserProfile" component={UserProfile} />
                    <Stack.Screen name="UserInfo" component={UserInfo} />
                    <Stack.Screen name="Reels" component={Reels} />
                    <Stack.Screen name="SaveReels" component={SaveReels} />
                    {/* <Stack.Screen name="Room_Invites" component={RoomInvitees} /> */}
                    <Stack.Screen
                      name="Onboarding"
                      component={OnboardingScreens}
                    />
                    <Stack.Screen name="Room" component={Room} />
                    <Stack.Screen name="RecordVideo" component={RecordVideo} />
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
