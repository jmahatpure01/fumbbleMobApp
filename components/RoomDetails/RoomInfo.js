import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import RoomInfoTab from './RoomInfoTab';
import CONFIG from '../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {screenWidth, screenHeight} = Dimensions.get('screen');

const RoomInfo = () => {
  const [data, setData] = useState([]);
  const [username, setUsername] = useState('');
  useEffect(() => {
    const fetchUserData = async () => {
      const token = await AsyncStorage.getItem('token');
      const userName = await AsyncStorage.getItem('username');
      setUsername(userName);
      const response = await fetch(CONFIG.SERVER_URL + `getUser/${username}`, {
        method: 'GET',
        headers: {
          Authorization: token,
        },
      });
      console.log('resp', response);
      if (response.ok) {
        const json = await response.json();
        console.log(json);
        setData(json.user);
      } else {
        console.log(response);
      }
    };

    fetchUserData();
    console.log('data', data);
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.profile}>
        <View style={styles.profileImgContainer}>
          {data?.pic_url ? (
            <Image
              source={{uri: `https://fumbble.com/static/${data?.pic_url}`}}
              style={styles.profileImg}
            />
          ) : (
            <Image
              source={require('../../assets/images/profileImg2.png')}
              style={styles.profileImg}
            />
          )}
          <Text style={styles.userName}>@{username}</Text>
        </View>
      </View>
      <View style={styles.tabs}>
        <RoomInfoTab data={data} />
      </View>
    </View>
  );
};

export default RoomInfo;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    height: screenHeight,
    backgroundColor: '#000000',
  },
  profile: {
    width: '100%',
    height: '40%',
    // borderBottomColor: "red",
    // borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImgContainer: {
    width: 120,
    height: 120,
    borderWidth: 1,
    borderColor: '#333333',
    padding: 6,
    borderRadius: 20,
  },
  profileImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  userName: {
    color: '#FFFFFF',
    marginTop: 20,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: 'Urbanist-Medium',
  },
  tabs: {
    height: '60%',
    paddingBottom: 20,
  },
});
