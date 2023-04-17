import {Dimensions, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {FlatList} from 'react-native';
import MyRoomCard from './MyRoomCard';

const screenHeight = Dimensions.get('screen').height;
const screenWidth = Dimensions.get('screen').width;

const MyRoom = () => {
  const eventData = [
    {
      id: 1,
      imagesource: require('../../assets/images/eventImg2.png'),
      eventTitle: 'Topic of the Live',
      eventDate: '17th Sep 2023 11:42 AM',
      eventInvitees: [
        require('../../assets/images/profileImg1.png'),
        require('../../assets/images/profileImg1.png'),
      ],
    },
    {
      id: 2,
      imagesource: require('../../assets/images/eventImg2.png'),
      eventTitle: 'Topic of the Live',
      eventDate: '12:34:56',
      eventInvitees: [
        require('../../assets/images/profileImg1.png'),
        require('../../assets/images/profileImg1.png'),
      ],
    },
    {
      id: 3,
      imagesource: require('../../assets/images/eventImg2.png'),
      eventTitle: 'Topic of the Live',
      eventDate: 'Go live',
      eventInvitees: [
        require('../../assets/images/profileImg1.png'),
        require('../../assets/images/profileImg1.png'),
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.myRoomTitle}>My Room</Text>
      </View>
      <FlatList
        data={eventData}
        renderItem={({item}) => <MyRoomCard eventData={item} />}
        showsVerticalScrollIndicator={false}
      />
      {/* {eventData.map((items) => {
        return <MyRoomModal eventData={items} />;
      })} */}
    </View>
  );
};

export default MyRoom;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    height: screenHeight,
    width: screenWidth,
    paddingHorizontal: 20,
    paddingTop: 50,
    // marginTop: 30,
  },
  myRoomTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    marginTop: 30,
    marginBottom: 20,
  },
});
