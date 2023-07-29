// App.js

import React from 'react';
import {Text, StyleSheet, TouchableOpacity} from 'react-native';
import {appleAuth} from '@invertase/react-native-apple-authentication';
import Apple from './Svgs/Apple';
import CONFIG from '../config';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function AppleSignInButton() {
  const navigation = useNavigation();

  onAppleButtonPress = async () => {
    // performs login request
    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      // Note: it appears putting FULL_NAME first is important, see issue #293
      requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
    });

    // get current authentication state for user
    // /!\ This method must be tested on a real device. On the iOS simulator it always throws an error.
    // const credentialState = await appleAuth.getCredentialStateForUser(appleAuthRequestResponse.user);

    // use credentialState response to ensure the user is authenticated
    // if (credentialState === appleAuth.State.AUTHORIZED) {
    // user is authenticated
    console.log(appleAuthRequestResponse);

    const response = await fetch(CONFIG.SERVER_URL + 'checkUser', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        email: appleAuthRequestResponse?.email,
        socialId: appleAuthRequestResponse.user,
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
      navigation.reset({
        index: 0,
        routes: [{name: 'Home'}],
      });
    } else {
      navigation.reset({
        index: 0,
        routes: [{name: 'Onboarding', params: {appleAuthRequestResponse}}],
      });
    }

    // }
  };

  return (
    <TouchableOpacity
      style={styles.googleBtn}
      onPress={() => onAppleButtonPress()}>
      <Apple style={styles.img} />
      <Text style={styles.btnText}>Login with Apple</Text>
    </TouchableOpacity>
  );
}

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

export default AppleSignInButton;
