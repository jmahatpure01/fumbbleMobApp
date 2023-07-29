import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import DropdownList from './DropdownList';
import {MotiView} from 'moti';
import CONFIG from '../../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {debounce} from 'lodash';

const CityDropdown = ({dropdownTitle, customStyle, getValue}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownValue, setdropdownValue] = useState('');
  const [cityData, setCityData] = useState([]);
  const [searchCity, setSearchCity] = useState('');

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

  // const handleDropdown = value => {
  //   setSearchCity(value);
  //   setShowDropdown(!showDropdown);
  // };

  useEffect(() => {
    !!searchCity ? setShowDropdown(true) : setShowDropdown(false);
  }, [searchCity]);

  const fetchData = async value => {
    setSearchCity(value);
    if (value.length >= 3) {
      const token = await AsyncStorage.getItem('token');
      const response = await fetch(CONFIG.SERVER_URL + `cities?q=${value}`, {
        method: 'GET',
        headers: {
          Authorization: token,
        },
      });
      if (response.ok) {
        const json = await response.json();
        setCityData(json?.cities);
        console.log('cities', cityData);
      }
    }
  };

  const delayFetchData = debounce(value => fetchData(value), 500);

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
        Cities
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
        ]}>
        <TextInput
          style={[styles.dropdownBody]}
          defaultValue={dropdownValue}
          // onChangeText={value => handleDropdown(value)}
          onChangeText={delayFetchData}
        />
      </TouchableOpacity>
      {showDropdown && (
        <ScrollView
          nestedScrollEnabled={true}
          style={styles.dropdownList}
          showsVerticalScrollIndicator={false}>
          {cityData?.map(item => {
            return (
              <DropdownList
                key={item?.id}
                listItem={item.city}
                onListPress={dropdownValue => setdropdownValue(dropdownValue)}
                closeDropdownOnPress={setShowDropdown}
                getValue={getValue}
              />
            );
          })}
        </ScrollView>
      )}
      {/* </View> */}
    </MotiView>
  );
};

export default CityDropdown;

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
    // paddingHorizontal: 15,
    height: 50,
    borderRadius: 50,
    backgroundColor: '#333333',
  },
  dropdownBody: {
    color: '#FFFFFF',
    paddingHorizontal: 20,
    height: '100%',
    borderRadius: 50,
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
    maxHeight: 150,
    paddingBottom: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    backgroundColor: '#333333',
  },
});
