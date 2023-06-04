import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {RTCView} from '../openvidu-adapter/lib';
import Button from './Button';
import Mic from './Svgs/Mic';
const {height} = Dimensions.get('window');
import MicOff from './Svgs/MicOff';
import {getNicknameTag} from '../utility';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ViewShot from 'react-native-view-shot';

const RoomVideoBox = props => {
  const [authUser, setAuthUser] = React.useState('');
  React.useEffect(() => {
    AsyncStorage.getItem('username').then(value => {
      setAuthUser(value);
    });
  }, []);
  const mute = connection => {
    if (props.muteUnmuteSubscriberMic && connection) {
      props.muteUnmuteSubscriberMic(connection);
    }
  };

  const [showOverflow, setShowOverflow] = React.useState(false);
  const toggleOverflowList = () => {
    setShowOverflow(!showOverflow);
  };

  const viewShot = React.createRef();

  const reportUser = () => {
    toggleOverflowList();
    // if (viewShot.current) {
    //   viewShot.current.capture().then(uri => {
    //     console.log('uri', uri);
    //     props.displayConfirmationForReport(props.stream, uri);
    //   });
    // }
  };

  return (
    <View style={styles.videoContainer}>
      <View
        style={[
          styles.borderContainer,
          props.isSpeaking && !props.isMuted ? styles.blueBorder : null,
        ]}>
        {props.role === 'MODERATOR' &&
        props.isHost &&
        authUser !== getNicknameTag(props.stream) ? (
          <View style={styles.btnRow}>
            <Button
              style={[
                styles.micBtn,
                props.stream?.audioActive && !props.isMuted
                  ? null
                  : styles.disabledBtn,
              ]}
              onPress={() => mute(props.stream?.connection)}>
              {props.stream?.audioActive && !props.isMuted ? (
                <Mic style={styles.micImage} color="white" />
              ) : (
                <MicOff style={styles.micImage} color="#333333" />
              )}
            </Button>
            <Button style={styles.dotBtn} onPress={() => toggleOverflowList()}>
              <Image
                style={styles.dotImage}
                source={require('../assets/3dots.png')}
              />
            </Button>
            {showOverflow ? (
              <View style={styles.overflowListContainer}>
                <TouchableOpacity
                  style={styles.overflowList}
                  onPress={reportUser}>
                  <Text style={styles.overflowListText}>Report</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <></>
            )}
          </View>
        ) : (
          <></>
        )}
        {/* <ViewShot ref={viewShot} options={{result: 'tmpfile'}}> */}
        <RTCView
          zOrder={0}
          objectFit="cover"
          mirror={true}
          streamURL={props.stream?.getMediaStream()?.toURL()}
          style={[
            styles.selfView,
            props.style,
            {
              minHeight:
                props.isSpeaking && !props.isMuted
                  ? height / 3 - 17
                  : height / 3 - 13,
            },
          ]}
        />
        {/* </ViewShot> */}
        <Text style={styles.name}>
          {authUser === getNicknameTag(props.stream)
            ? 'You'
            : getNicknameTag(props.stream)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  videoContainer: {
    flex: 1,
  },
  borderContainer: {
    position: 'relative',
  },
  selfView: {
    minWidth: '50%',
    maxWidth: '100%',
    minHeight: height / 3,
    maxHeight: '100%',
    zIndex: 0,
  },
  micImage: {
    height: 15,
    width: 12,
  },
  dotBtn: {
    backgroundColor: 'transparent',
    paddingHorizontal: 10,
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
    top: '5%',
    left: '5%',
    flex: 1,
    flexDirection: 'row',
    width: '90%',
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
  overflowListContainer: {
    position: 'absolute',
    right: 0,
    top: 30,
  },
  overflowList: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 4,
    borderRadius: 4,
  },
  overflowListText: {
    color: '#000',
    fontFamily: 'Urbanist-Medium',
    fontSize: 12,
  },
});

export default RoomVideoBox;
