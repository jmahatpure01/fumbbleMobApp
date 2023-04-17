import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';

const MyRoomCard = ({eventData}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={eventData?.imagesource} style={styles.evntImage} />
      </View>
      <View style={styles.eventInfo}>
        <View style={styles.infoTitleContainer}>
          <Text style={styles.infoTitle}>{eventData?.eventTitle}</Text>
        </View>
        <View style={styles.infoInvitees}>
          <Text style={{color: '#FFFFFF', fontSize: 13}}>With</Text>
          {eventData.eventInvitees.map((item, index) => {
            return (
              <Image key={index} source={item} style={styles.infoInviteesImg} />
            );
          })}
        </View>
        <TouchableOpacity style={styles.infoDate}>
          <Text style={styles.infoDateContents}>{eventData?.eventDate}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MyRoomCard;

const styles = StyleSheet.create({
  container: {
    // width: screenWidth - 50,
    width: '100%',
    height: 140,
    borderRadius: 15,
    flexDirection: 'row',
    paddingVertical: 10,
    backgroundColor: '#333333',
    marginVertical: 20,
  },
  imageContainer: {
    width: '30%',
    height: '100%',
    marginLeft: 10,
    marginRight: 15,
  },
  evntImage: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
    resizeMode: 'cover',
  },
  eventInfo: {
    width: '60%',
    justifyContent: 'space-between',
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  infoTitle: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  infoInvitees: {
    flexDirection: 'row',
  },
  infoInviteesImg: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  infoDate: {
    width: '100%',
    justifyContent: 'center',
    backgroundColor: '#707070',
    height: 30,
    borderRadius: 50,
  },
  infoDateContents: {
    textAlign: 'center',
    color: '#FFFFFF',
  },
});
