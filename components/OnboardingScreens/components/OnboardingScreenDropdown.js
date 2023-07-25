import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import DropdownList from './DropdownList';
import {MotiView} from 'moti';

const OnboardingScreenDropdown = ({
  dropdownTitle,
  customStyle,
  getValue,
  data,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownValue, setdropdownValue] = useState('select');

  // const data = [
  //   {
  //     id: 1,
  //     city: 'Pune',
  //   },
  //   {
  //     id: 2,
  //     city: 'Bhopal',
  //   },
  //   {
  //     id: 3,
  //     city: 'Mumbai',
  //   },
  // ];

  const profilePageStyle = {
    dropdownContainer: {
      height: 44,
      // marginBottom: 28,
    },
    dropdownHeader: {
      fontSize: 15,
      textAlign: 'left',
      marginLeft: 12,
      marginBottom: 14,
    },
  };

  return (
    <MotiView
      style={styles.dropdown}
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
      {/* <View style={styles.dropdown}> */}
      <Text
        style={[
          styles.dropdownHeader,
          customStyle === 'profilePage' && profilePageStyle.dropdownHeader,
        ]}>
        {dropdownTitle}
      </Text>
      <TouchableOpacity
        style={[
          styles.dropdownContainer,
          showDropdown && {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          },
          customStyle === 'profilePage' && profilePageStyle.dropdownContainer,
        ]}
        onPress={() => setShowDropdown(!showDropdown)}>
        <View style={styles.dropdownBody}>
          <Text style={styles.dropdownText} id={data?.id}>
            {dropdownValue}{' '}
          </Text>
          {/* <Icon name="chevron-down-outline" color="#FFFFFF" size={20} /> */}
        </View>
      </TouchableOpacity>
      {showDropdown && (
        <View style={styles.dropdownList}>
          {data?.map(item => {
            return (
              <DropdownList
                listItem={item.city}
                onListPress={dropdownValue => setdropdownValue(dropdownValue)}
                closeDropdownOnPress={showDropdown =>
                  setShowDropdown(showDropdown)
                }
                getValue={getValue}
              />
            );
          })}
        </View>
      )}
      {/* </View> */}
    </MotiView>
  );
};

export default OnboardingScreenDropdown;

const styles = StyleSheet.create({
  dropdown: {
    width: '80%',
    flex: 1,
    marginBottom: 20,
  },
  dropdownHeader: {
    color: '#EEEEEE',
    fontSize: 27,
    fontFamily: 'Urbanist-Regular',
    textAlign: 'center',
    marginBottom: 20,
  },
  dropdownContainer: {
    height: 50,
    borderRadius: 50,
    backgroundColor: '#333333',
  },
  dropdownBody: {
    paddingHorizontal: 20,
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    // width: "80%",
    color: '#FFFFFF',
    // textAlign: "center",
  },
  dropdownList: {
    // borderWidth: 2,
    // borderColor: 'red',
    paddingBottom: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    backgroundColor: '#333333',
    maxHeight: 200,
  },
});
