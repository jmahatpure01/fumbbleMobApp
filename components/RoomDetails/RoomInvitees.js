import {
  Dimensions,
  StyleSheet,
  Text,
  View,
  ScrollView,
  FlatList,
} from 'react-native';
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
    <View style={styles.container}>
      <Text style={styles.roomTitle}>Room invites</Text>
      <FlatList
        data={invitationData}
        renderItem={({item}) => (
          <View
            style={[
              item.id === 1 && {marginTop: 30},
              item.id === invitationData.length && {marginBottom: 40},
            ]}>
            <InvitesList inviteeData={item} />
          </View>
        )}
      />
    </View>
  );
};

export default RoomInvitees;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    // minHeight: screenHeight,
    paddingHorizontal: 25,
    paddingTop: 20,
  },
  roomTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    marginTop: 60,
    // marginBottom: 30,
  },
});
