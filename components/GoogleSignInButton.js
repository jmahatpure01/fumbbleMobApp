import React from 'react';
import {Text, TouchableOpacity, StyleSheet, Image, Platform} from 'react-native';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CONFIG from '../config';

const GoogleSignInButton = props => {
  const navigation = useNavigation();
  React.useEffect(() => {
    if(Platform.OS === 'android') {
      GoogleSignin.configure();
    }
  }, []);

  // Somewhere in your code
  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('user info', userInfo);
      if (userInfo?.user?.email) {
        const response = await fetch(CONFIG.SERVER_URL + 'checkUser', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            email: userInfo.user.email,
            socialId: userInfo.user.id,
            // age: 25,
          }),
        });
        console.log('response', response);
        if (response.ok) {
          const json = await response.json();
          console.log('json response', json);
          AsyncStorage.setItem('token', json?.user?.uuid);
          const token = await AsyncStorage.getItem('token');
          console.log('token', token);
          AsyncStorage.setItem('username', json?.user?.username);
          console.log('username', json?.user?.username);
          if (json?.user?.face_recognition_status !== 'pending') {
            AsyncStorage.setItem('picsUploaded', 'true');
          }
          // navigation.replace('Home');
          navigation.reset({
            index: 0,
            routes: [{name: 'Home'}],
          });
        } else {
          // navigation.replace('Onboarding');
          navigation.reset({
            index: 0,
            routes: [{name: 'Onboarding', params: {userInfo}}],
          });
        }
      }
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
      } else {
        // some other error happened
      }
    }
  };
  return (
    <TouchableOpacity style={styles.googleBtn} onPress={() => signIn()}>
      <Image source={require('../assets/g.png')} style={styles.img} />
      <Text style={styles.btnText}>Login with Google</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  googleBtn: {
    flex: 1,
    flexDirection: 'row',
    maxHeight: 48,
    borderRadius: 50,
    backgroundColor: '#eeeeee',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
    marginHorizontal: '10%',
  },
  btnText: {
    color: '#333333',
    fontFamily: 'WorkSans-Regular',
    fontWeight: '400',
    fontSize: 16,
    marginLeft: 12,
  },
  img: {
    height: 26,
    width: 26,
  },
});

export default GoogleSignInButton;
