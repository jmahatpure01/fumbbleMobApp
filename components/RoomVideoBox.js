import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {RTCView} from '../openvidu-adapter/lib';
import Button from './Button';
import Mic from './Svgs/Mic';
import MicOff from './Svgs/MicOff';

const RoomVideoBox = props => {
  const isHost = stream => {
    try {
      if (
        stream.connection &&
        JSON.parse(stream.connection.data) &&
        'isHost' in JSON.parse(stream.connection.data)
      ) {
        return JSON.parse(stream.connection.data).isHost;
      }
    } catch (error) {}
    return false;
  };

  const getNicknameTag = stream => {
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

  const mute = () => {};

  return (
    <View style={styles.videoContainer}>
      <View
        style={[
          styles.borderContainer,
          props.isSpeaking ? styles.blueBorder : null,
        ]}>
        {isHost(props.stream) ? (
          <View style={styles.btnRow}>
            <Button
              style={[
                styles.micBtn,
                props.stream?.activeAudio ? null : styles.disabledBtn,
              ]}
              onPress={() => mute()}>
              {props.stream?.activeAudio ? (
                <Mic style={styles.micImage} color="white" />
              ) : (
                <MicOff style={styles.micImage} color="#333333" />
              )}
            </Button>
            <Button style={styles.dotBtn}>
              <Image
                style={styles.dotImage}
                source={require('../assets/3dots.png')}
              />
            </Button>
          </View>
        ) : (
          <></>
        )}
        <RTCView
          zOrder={0}
          objectFit="cover"
          mirror={props.mirror}
          streamURL={props.stream?.getMediaStream().toURL()}
          style={props.style || styles.selfView}
        />
        <Text style={styles.name}>{getNicknameTag(props.stream)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  videoContainer: {
    minWidth: '50%',
    minHeight: 213,
  },
  borderContainer: {
    position: 'relative',
  },
  selfView: {
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  micImage: {
    height: 15,
    width: 12,
  },
  dotBtn: {
    backgroundColor: 'transparent',
  },
  dotImage: {
    height: 13,
    width: 3,
  },
  micBtn: {
    width: 27,
    height: 27,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 27,
  },
  btnRow: {
    position: 'absolute',
    top: 10,
    left: 10,
    flex: 1,
    flexDirection: 'row',
    width: '85%',
    justifyContent: 'space-between',
    zIndex: 1,
  },
  name: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    fontFamily: 'Urbanist',
    fontWeight: '500',
    fontSize: 12,
    color: 'white',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  disabledBtn: {
    backgroundColor: '#eee',
  },
  blueBorder: {
    borderColor: '#5855D6',
    borderWidth: 2,
  },
});

export default RoomVideoBox;
