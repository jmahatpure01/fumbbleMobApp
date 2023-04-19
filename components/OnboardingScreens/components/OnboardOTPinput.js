import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import TextInputField from './TextInputField';

const OnboardOTPinput = ({value, handleInputChange}) => {
  return (
    <TextInputField
      inputFieldTitle="Enter OTP"
      inputType="numeric"
      size="small"
      value={value}
      handleInputChange={handleInputChange}
      maxLength={6}
    />
  );
};

export default OnboardOTPinput;

const styles = StyleSheet.create({});
