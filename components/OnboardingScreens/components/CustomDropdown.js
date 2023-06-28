import React, {useState} from 'react';
import {StyleSheet, Text} from 'react-native';
import {SelectCountry} from 'react-native-element-dropdown';
import {MotiView} from 'moti';
import {Dropdown} from 'react-native-element-dropdown';

const local_data = [
  {
    value: '1',
    lable: 'Country 1',
  },
  {
    value: '2',
    lable: 'Country 2',
  },
  {
    value: '3',
    lable: 'Country 3',
  },
  {
    value: '4',
    lable: 'Country 4',
  },
  {
    value: '5',
    lable: 'Country 5',
  },
];

const data = [
  {label: 'Item 1', value: '1'},
  {label: 'Item 2', value: '2'},
  {label: 'Item 3', value: '3'},
  {label: 'Item 4', value: '4'},
  {label: 'Item 5', value: '5'},
  {label: 'Item 6', value: '6'},
  {label: 'Item 7', value: '7'},
  {label: 'Item 8', value: '8'},
];

const CustomDropdown = ({
  //   data,
  dropdownValue,
  changeHandler,
  dropdownTitle,
  inputFieldTitle,
}) => {
  const [value, setValue] = useState(null);
  return (
    <MotiView
      style={styles.dropdownContainer}
      from={{
        translateX: 200,
        // opacity: 0
      }}
      animate={{
        translateX: 0,
        // opacity: 1,
        // easing: "ease-in-out",
      }}
      transition={{
        type: 'timing',
        duration: 300,
      }}>
      <Text style={[styles.dropdownHeader]}>{inputFieldTitle}</Text>
      <Dropdown
        showsVerticalScrollIndicator={false}
        style={styles.dropdown}
        containerStyle={styles.containerStyle}
        selectedTextStyle={styles.selectedTextStyle}
        placeholderStyle={styles.placeholderStyle}
        iconStyle={styles.iconStyle}
        iconColor="#FFFFFF"
        data={data}
        // search
        maxHeight={200}
        labelField="label"
        valueField="value"
        placeholder={!!dropdownValue ? dropdownValue : ''}
        // searchPlaceholder={}
        value={value}
        onChange={item => {
          setValue(item.value);
        }}
      />
    </MotiView>
  );
};

export default CustomDropdown;

const styles = StyleSheet.create({
  dropdownContainer: {
    width: '80%',
    flex: 1,
  },
  dropdown: {
    height: 45,
    borderRadius: 50,
    backgroundColor: '#333333',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  containerStyle: {
    marginTop: 10,
    borderRadius: 10,
  },
  placeholderStyle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#FFFFFF',
  },
  selectedTextStyle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#FFFFFF',
    fontFamily: 'Urbanist-Medium',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  inputHeader: {
    width: '100%',
    color: '#EEEEEE',
    fontSize: 27,
    fontFamily: 'Urbanist-Medium',
    textAlign: 'center',
    marginBottom: 20,
  },
  dropdownHeader: {
    width: '100%',
    color: '#EEEEEE',
    fontSize: 16,
    fontFamily: 'Urbanist-Medium',
    textAlign: 'left',
    marginBottom: 20,
    marginLeft: 10,
  },
});
