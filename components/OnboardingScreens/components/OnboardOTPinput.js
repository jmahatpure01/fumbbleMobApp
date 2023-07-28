import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import TextInputField from './TextInputField';

const OnboardOTPinput = ({value, handleInputChange, otpValue}) => {
  return (
    <>
      <TextInputField
        inputFieldTitle="Enter OTP"
        inputType="numeric"
        size="small"
        value={value}
        handleInputChange={handleInputChange}
        maxLength={6}
      />
      {!!otpValue && <Text style={{color: 'white'}}>{otpValue}</Text>}
    </>
  );
};

export default OnboardOTPinput;

const styles = StyleSheet.create({});
