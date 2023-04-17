import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import TextInputField from './TextInputField';

const OnboardOTPinput = () => {
  return (
    <TextInputField
      inputFieldTitle="Enter OTP"
      inputType="numeric"
      size="small"
    />
  );
};

export default OnboardOTPinput;

const styles = StyleSheet.create({});
