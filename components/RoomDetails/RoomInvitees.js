import {Dimensions, StyleSheet, Text, View, ScrollView} from 'react-native';
import React from 'react';
import InvitesList from './InvitesList';
const {screenHeight, screenWidth} = Dimensions.get('screen');

const RoomInvitees = () => {
  const invitationData = [
    {
      id: 1,
      imageSource: require('../../assets/images/profileImg2.png'),
      userName: 'username',
    },
    {
      id: 2,
      imageSource: require('../../assets/images/profileImg2.png'),
      userName: 'username 1',
    },
    {
      id: 3,
      imageSource: require('../../assets/images/profileImg2.png'),
      userName: 'username 2',
    },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <Text style={styles.roomTitle}>Room invites</Text>
      {invitationData.map(items => {
        return <InvitesList inviteeData={items} />;
      })}
    </ScrollView>
  );
};

export default RoomInvitees;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    minHeight: screenHeight,
    paddingHorizontal: 25,
    paddingTop: 20,
  },
  roomTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    marginTop: 60,
    marginBottom: 30,
  },
});
