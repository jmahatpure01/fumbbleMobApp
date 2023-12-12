import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  TextInput,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Camera, useCameraDevices} from 'react-native-vision-camera';
import Video from 'react-native-video';
import defaultStyles from '../styles/default.style';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Video as videoCompressor} from 'react-native-compressor';
import CONFIG from '../config';
import {useNavigation} from '@react-navigation/native';

const RecordVideo = () => {
  const screenHeight = Dimensions.get('window').height;
  const navigation = useNavigation();
  useEffect(() => {
    const requestPerm = async () => {
      const newCameraPermission = await Camera.requestCameraPermission();
      const newMicrophonePermission =
        await Camera.requestMicrophonePermission();
    };
    requestPerm();
  }, []);
  const devices = useCameraDevices();
  const device = devices.back;
  const camera = React.createRef();
  const [video, setVideo] = useState(null);
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [serverResponse, setServerResponse] = useState('');
  const startVideoRecording = async () => {
    setRecording(true);
    await camera.current.startRecording({
      // flash: 'on',
      onRecordingFinished: video => setVideo(video.path),
      onRecordingError: error => console.error(error),
    });
  };

  useEffect(() => {
    console.log('rec', recording);
    console.log('vid', video);
  }, [video]);

  const stopVideoRecording = async () => {
    await camera.current.stopRecording();
    setRecording(false);
  };

  const sendToServer = async () => {
    setLoading(true);
    const data = new FormData();
    const userName = await AsyncStorage.getItem('username');
    const token = await AsyncStorage.getItem('token');
    if (userName && token && video && videoTitle.length > 0) {
      const videoFile = await videoCompressor.compress(video, {
        compressionMethod: 'auto',
      });
      data.append('title', videoTitle);
      data.append('video', {
        uri: videoFile,
        name: userName + videoTitle + 'vid.mp4',
        type: 'video/mp4',
      });
      data.append('description', videoDescription);
      console.log('data', data.video);
      const response = await fetch(CONFIG.SERVER_URL + 'video', {
        method: 'POST',
        headers: {
          Authorization: token,
        },
        body: data,
      });
      console.log('res', response.json());
      if (response.ok) {
        navigation.navigate('Home');
      } else {
        setServerResponse(response.json());
        Alert.alert(`Error :(, ${serverResponse} `);
        setVideo(null);
        setLoading(false);
      }
      setLoading(false);
    }
  };

  const discardVideo = () => {
    setVideo(null);
  };

  if (device == null || loading)
    return (
      <View style={defaultStyles.loaderContainer}>
        <ActivityIndicator color={'white'} />
      </View>
    );

  return (
    <SafeAreaView style={defaultStyles.flexContainer}>
      {video ? (
        <View
          style={{
            flexDirection: 'column',
            zIndex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            padding: 10,
          }}>
          <View
            style={{
              // zIndex: 1,
              flexDirection: 'row',
              // backgroundColor: 'rgba(0, 0, 0, 0.4)',
              // padding: 10,
            }}>
            <TouchableOpacity
              style={{
                width: '50%',
                borderRightWidth: 1,
                borderRightColor: 'white',
              }}
              onPress={sendToServer}>
              <Text style={{textAlign: 'center'}}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{width: '50%'}} onPress={discardVideo}>
              <Text style={{textAlign: 'center'}}>Discard</Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text style={{paddingHorizontal: 10}}>Title</Text>
            <TextInput
              placeholder="Enter title.."
              defaultValue={videoTitle}
              onChangeText={val => setVideoTitle(val)}
              style={{
                color: '#FFFFFF',
                fontSize: 12,
                fontFamily: 'WorkSans-Regular',
                fontWeight: '500',
                width: '100%',
                height: 35,
                paddingHorizontal: 10,
                borderWidth: 1,
                borderColor: '#FFFFFF',
                borderRadius: 10,
                marginVertical: 10,
              }}
            />
          </View>
          <View>
            <Text style={{paddingHorizontal: 10}}>Description</Text>
            <TextInput
              placeholder="Video Description........."
              defaultValue={videoDescription}
              onChangeText={val => setVideoDescription(val)}
              multiline={true}
              numberOfLines={4}
              style={{
                color: '#FFFFFF',
                fontSize: 12,
                fontFamily: 'WorkSans-Regular',
                fontWeight: '500',
                width: '100%',
                paddingHorizontal: 10,
                borderWidth: 1,
                borderColor: '#FFFFFF',
                borderRadius: 10,
                marginVertical: 10,
                textAlignVertical: 'top',
              }}
            />
          </View>
        </View>
      ) : recording ? (
        <View
          style={{
            zIndex: 1,
            position: 'absolute',
            top: screenHeight - 100,
            bottom: 0,
            left: 0,
            flex: 1,
            height: '100%',
            width: '100%',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity
            style={{
              backgroundColor: 'transparent',
              borderWidth: 7,
              borderColor: 'white',
              width: 70,
              height: 70,
              borderRadius: 100,
              alignSelf: 'center',
              marginBottom: 50,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            activeOpacity={0}
            onPress={stopVideoRecording}>
            <View
              style={{
                backgroundColor: '#5855D6',
                width: '100%',
                height: '100%',
                borderRadius: 100,
              }}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View
          style={{
            zIndex: 1,
            position: 'absolute',
            top: screenHeight - 100,
            left: 0,
            flex: 1,
            height: '100%',
            width: '100%',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity
            style={{
              backgroundColor: 'transparent',
              borderWidth: 7,
              borderColor: 'white',
              width: 70,
              height: 70,
              borderRadius: 100,
              alignSelf: 'center',
              marginBottom: 50,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            activeOpacity={0}
            onPress={startVideoRecording}>
            <View
              style={{
                backgroundColor: 'red',
                width: '100%',
                height: '100%',
                borderRadius: 100,
              }}
            />
          </TouchableOpacity>
        </View>
      )}
      <Camera
        ref={camera}
        style={{width: '100%', height: '100%', zIndex: 0}}
        device={device}
        isActive={!video}
        audio={true}
        // isActive={!recording}
        video={true}
      />

      {video ? (
        <Video
          source={{uri: video}}
          style={styles.backgroundVideo}
          resizeMode="cover"
          repeat={true}
        />
      ) : (
        <></>
      )}
    </SafeAreaView>
  );
};

export default RecordVideo;

const styles = StyleSheet.create({
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
});
