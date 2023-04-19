import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';

const DropdownList = ({
  listItem,
  onListPress,
  closeDropdownOnPress,
  getValue,
}) => {
  // console.log(listItem);
  const handlePress = () => {
    onListPress(listItem);
    getValue(listItem);
    closeDropdownOnPress(false);
  };
  return (
    <TouchableOpacity onPress={handlePress}>
      <Text style={{color: 'red'}}>{listItem}</Text>
    </TouchableOpacity>
  );
};

export default DropdownList;

const styles = StyleSheet.create({});
