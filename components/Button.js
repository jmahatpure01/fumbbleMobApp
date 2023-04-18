import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';

const Button = props => {
  return (
    <TouchableOpacity
      style={[
        styles.btnContainer,
        props.style,
        props.disabled ? styles.disabledBtn : {},
      ]}
      disabled={props.disabled}
      onPress={() => props.onPress()}>
      {props.children ? (
        props.children
      ) : props.text ? (
        <Text
          style={[
            styles.btnText,
            props.textStyle,
            props.disabled ? styles.disabledBtnText : {},
          ]}>
          {props.text}
        </Text>
      ) : (
        <></>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnContainer: {
    flexDirection: 'row',
    backgroundColor: '#5855D6',
    borderRadius: 19,
    alignItems: 'center',
  },
  btnText: {
    textAlign: 'center',
    color: '#FFFFFF',
    fontFamily: 'Urbanist-Medium',
    fontWeight: '500',
    fontSize: 12,
    width: '100%',
  },
  disabledBtn: {
    backgroundColor: '#EEEEEE',
  },
  disabledBtnText: {
    color: '#000',
  },
});

export default Button;
