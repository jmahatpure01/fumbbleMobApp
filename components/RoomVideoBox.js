import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {RTCView} from '../openvidu-adapter/lib';
import Button from './Button';

const RoomVideoBox = props => {
  const getNicknameTag = stream => {
    // Gets the nickName of the user
    try {
      if (
        stream.connection &&
        JSON.parse(stream.connection.data) &&
        JSON.parse(stream.connection.data).clientData
      ) {
        return JSON.parse(stream.connection.data).clientData;
      }
    } catch (error) {}
    return '';
  };
  return (
    <View style={styles.videoContainer}>
      {props.isHost ? (
        <>
          <Button style={styles.micBtn}>
            <Image
              style={styles.micImage}
              source={require('../assets/mic.png')}
            />
          </Button>
          <Button style={styles.micBtn}>
            <Image
              style={styles.micImage}
              source={require('../assets/3dots.png')}
            />
          </Button>
        </>
      ) : (
        <></>
      )}
      <RTCView
        zOrder={0}
        objectFit="cover"
        mirror={props.mirror}
        streamURL={props.stream?.getMediaStream().toURL()}
        style={styles.selfView}
      />
      <Text style={styles.name}>{getNicknameTag(props.stream)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  videoContainer: {
    position: 'relative',
  },
  selfView: {
    width: '50%',
    height: 213,
    zIndex: 0,
  },
  micImage: {
    height: 15,
    width: 12,
  },
  micBtn: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  name: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    fontFamily: 'Urbanist',
    fontWeight: '500',
    fontSize: 12,
  },
});

export default RoomVideoBox;
