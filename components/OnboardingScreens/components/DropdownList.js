import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';

const DropdownList = ({
  listItem,
  onListPress,
  closeDropdownOnPress,
  getValue,
  id,
}) => {
  // console.log(listItem);
  const handlePress = () => {
    onListPress(listItem);
    // getValue(listItem);
    closeDropdownOnPress(false);
  };
  return (
    <TouchableOpacity
      key={id}
      onPress={handlePress}
      style={{marginVertical: 4, marginLeft: 20}}>
      <Text style={{color: '#FFFFFF'}}>{listItem}</Text>
    </TouchableOpacity>
  );
};

export default DropdownList;

const styles = StyleSheet.create({});
