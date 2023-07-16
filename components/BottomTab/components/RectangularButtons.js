import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React, {useEffect} from 'react';

const RectangularButtons = ({
  btnTitle,
  pressHandler,
  customStyles,
  btnBackground,
}) => {
  let customStyleVar;
  let backgroundColorVar;
  function getCustomStyles(customStyles) {
    let customStyleObj = {
      regular: function () {
        customStyleVar = {
          width: 121,
        };
      },
      medium: function () {
        customStyleVar = {
          width: 127,
        };
      },
      large: function () {
        customStyleVar = {
          width: 167,
        };
      },
      xlarge: function () {
        customStyleVar = {
          width: 170,
        };
      },
    };

    customStyleObj[customStyles]();

    return customStyleVar;
  }
  function getCustomBackground(btnBackground) {
    let customBackground = {
      active: function () {
        backgroundColorVar = '#5855D6';
      },
      inactive: function () {
        backgroundColorVar = '#707070';
      },
      activeWhite: function () {
        backgroundColorVar = '#EEEEEE';
      },
      warn: function () {
        backgroundColorVar = '#C42E2E';
      },
    };
    customBackground[btnBackground]();
    return backgroundColorVar;
  }

  return (
    <TouchableOpacity
      style={[
        styles.defaultSize,
        customStyles && getCustomStyles(customStyles),
        btnBackground && {backgroundColor: getCustomBackground(btnBackground)},
      ]}
      onPress={pressHandler}>
      <Text
        style={[
          styles.defaultText,
          btnBackground === 'activeWhite' && {color: '#000000'},
        ]}>
        {btnTitle}
      </Text>
      {/* <Text
        style={[
          styles.defaultText,
          btnBackground === 'activeWhite' && {color: '#000000'},
        ]}>
        Report
      </Text> */}
    </TouchableOpacity>
  );
};

export default RectangularButtons;

const styles = StyleSheet.create({
  defaultSize: {
    width: 71,
    height: 27,
    borderRadius: 19,
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  defaultText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontFamily: 'WorkSans-Regular',
  },
});
