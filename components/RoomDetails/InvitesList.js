import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';

const InvitesList = ({inviteeData}) => {
  return (
    <View key={inviteeData?.id} style={styles.container}>
      <View style={styles.inviteeImgContainer}>
        <Image source={inviteeData?.imageSource} style={styles.inviteeImg} />
        <Text style={styles.inviteeName}>{inviteeData.userName}</Text>
      </View>
      <View style={styles.inviteeControl}>
        <TouchableOpacity style={styles.inviteeControlTrue}>
          {/* <Icon name="checkmark" size={22} color="#FFFFFF" /> */}
        </TouchableOpacity>
        <TouchableOpacity style={styles.inviteeControlFalse}>
          {/* <Icon name="checkmark" size={22} color="#FFFFFF" /> */}
          <Image
            source={require('../../assets/cross.png')}
            style={{width: '100%', height: '100%'}}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default InvitesList;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 55,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  inviteeImgContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inviteeImg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    resizeMode: 'contain',
  },
  inviteeName: {
    fontSize: 14,
    marginLeft: 12,
    color: '#FFFFFF',
  },
  inviteeControl: {
    width: '35%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  inviteeControlTrue: {
    width: 30,
    height: 30,
    borderRadius: 15,
    padding: 2,
    backgroundColor: '#5855D6',
    alignItems: 'center',
  },
  inviteeControlFalse: {
    width: 30,
    height: 30,
    borderRadius: 15,
    padding: 8,
    backgroundColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
