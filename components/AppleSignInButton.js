// App.js

import React from 'react';
import { View } from 'react-native';
import { AppleButton, appleAuth } from '@invertase/react-native-apple-authentication';


function AppleSignInButton() {
    onAppleButtonPress = async() => {
        // performs login request
  const appleAuthRequestResponse = await appleAuth.performRequest({
    requestedOperation: appleAuth.Operation.LOGIN,
    // Note: it appears putting FULL_NAME first is important, see issue #293
    requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
  });

  // get current authentication state for user
  // /!\ This method must be tested on a real device. On the iOS simulator it always throws an error.
  const credentialState = await appleAuth.getCredentialStateForUser(appleAuthRequestResponse.user);

  // use credentialState response to ensure the user is authenticated
  if (credentialState === appleAuth.State.AUTHORIZED) {
    // user is authenticated
  }
    }
    
  return (
    <View>
      <AppleButton
        buttonStyle={AppleButton.Style.WHITE}
        buttonType={AppleButton.Type.SIGN_IN}
        style={{
          width: '80%', // You must specify a width
          height: 48, // You must specify a height
          marginHorizontal: '10%',
          color: '#333333',
        fontFamily: 'WorkSans-Regular',
        fontWeight: '400',
        fontSize: 16,
        borderRadius: 50,
        backgroundColor: '#eeeeee',
        }}
        onPress={() => onAppleButtonPress()}
      />
    </View>
  );
}

export default AppleSignInButton;