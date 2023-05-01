import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import RoomInfoTab from './RoomInfoTab';

const {screenWidth, screenHeight} = Dimensions.get('screen');

const RoomInfo = () => {
  return (
    <View style={styles.container}>
      <View style={styles.profile}>
        <View style={styles.profileImgContainer}>
          <Image
            source={require('../../assets/images/profileImg2.png')}
            style={styles.profileImg}
          />
          <Text style={styles.userName}>@username</Text>
        </View>
      </View>
      <View style={styles.tabs}>
        <RoomInfoTab />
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
    fontSize: 18,
    fontWeight: 300,
  },
  tabs: {
    height: '60%',
    paddingBottom: 20,
  },
});
