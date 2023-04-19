import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import OnboardingScreenDropdown from './OnboardingScreenDropdown';

const InputSexDropdown = ({getValue}) => {
  const sexData = [
    {
      id: 1,
      city: 'Female',
    },
    {
      id: 2,
      city: 'Male',
    },
    {
      id: 3,
      city: 'Others',
    },
  ];
  return (
    <OnboardingScreenDropdown
      dropdownTitle="Sex"
      getValue={getValue}
      data={sexData}
    />
  );
};

export default InputSexDropdown;

const styles = StyleSheet.create({});
