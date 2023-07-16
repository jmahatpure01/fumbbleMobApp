import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import ArrowLeft from '../../Svgs/ArrowLeft';

const OnboardingScreenButton = ({
  btnText,
  navigation,
  nextRoute,
  customStyle,
  onBtnPress,
  btnCompId,
  dataSize,
  pressHandler,
}) => {
  const profilePageStyle = {
    btnContainer: {
      height: 44,
      backgroundColor: '#5855D6',
      marginBottom: 20,
    },
    btnText: {
      fontSize: 15,
      color: '#FFFFFF',
    },
  };

  // const pressHandler = () => {
  //   if (btnCompId === dataSize - 1) {
  //     btnCompId = -1;
  //   }
  //   onBtnPress(btnCompId + 1);
  //   // navigation.navigate(nextRoute)
  // };

  return (
    <TouchableOpacity
      style={[
        styles.btnContainer,
        customStyle === 'profilePage' && profilePageStyle.btnContainer,
      ]}
      // onPress={() => navigation.navigate(nextRoute)}
      onPress={pressHandler}>
      <Text
        style={[
          styles.btnText,
          customStyle === 'profilePage' && profilePageStyle?.btnText,
        ]}>
        {btnText}
      </Text>
      <ArrowLeft style={styles.arrowLeftImage} color="#000000" />
      {/* <Image source={require('../../../assets/logos/google_logo.png')} style={styles.btnImg} /> */}
      {/* <Icon name="arrow-forward-outline" style={styles.btnImg} size={18} /> */}
    </TouchableOpacity>
  );
};

export default OnboardingScreenButton;

const styles = StyleSheet.create({
  btnContainer: {
    backgroundColor: '#EEEEEE',
    width: '80%',
    height: 50,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 50,
  },
  btnText: {
    color: '#000000',
    fontSize: 18,
    fontFamily: 'WorkSans-Regular',
    width: '62%',
    textAlign: 'right',
  },
  arrowLeftImage: {
    width: 15,
    height: 15,
  },
});
