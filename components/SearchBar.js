import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';

const SearchBar = ({value, handleChange, placeHolderText}) => {
  // const [searchItem, setSearchItem] = useState('');
  return (
    <TouchableOpacity style={styles.container}>
      <TextInput
        // value={value}
        defaultValue={value}
        placeholder={placeHolderText}
        placeholderTextColor="#FFFFFF"
        onChangeText={handleChange}
        style={styles.inputContainer}
        autoFocus={true}
      />
    </TouchableOpacity>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    width: '80%',
    height: 35,
    backgroundColor: '#333333',
    borderRadius: 50,
  },
  inputContainer: {
    width: '100%',
    height: '100%',
    color: '#FFFFFF',
    fontFamily: 'Urbanist-Medium',
    fontSize: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
