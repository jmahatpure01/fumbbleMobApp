import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Mic from '../../Svgs/Mic';

const RoundButton = ({children, btnBackground, handlePress}) => {
  let customBackgroundVar;
  function getBackgroundColor(btnBackground) {
    let customBackground = {
      dark: function () {
        customBackgroundVar = '#000000';
      },
      inactive: function () {
        customBackgroundVar = '#333333';
      },
    };

    customBackground[btnBackground]();
    return customBackgroundVar;
  }

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.default,
        btnBackground && {backgroundColor: getBackgroundColor(btnBackground)},
      ]}>
      {/* <Image source={require('../../../assets/mic.png')} style={styles.icon} /> */}
      {/* <Image source={iconSrc} style={styles.icon} /> */}
      {children}
    </Pressable>
  );
};

export default RoundButton;

const styles = StyleSheet.create({
  default: {
    width: 27,
    height: 27,
    borderRadius: 13.5,
    backgroundColor: '#5855D6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 12,
    height: 15,
  },
});
