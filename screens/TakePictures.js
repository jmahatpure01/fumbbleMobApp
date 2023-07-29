/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView
} from 'react-native';
import {useCameraDevices, Camera} from 'react-native-vision-camera';
import defaultStyles from '../styles/default.style';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CONFIG from '../config';
import {Image as imageCompressor} from 'react-native-compressor';

const TakePictures = () => {
  React.useEffect(() => {
    const requestPerm = async () => {
      const newCameraPermission = await Camera.requestCameraPermission();
      const newMicrophonePermission =
        await Camera.requestMicrophonePermission();
    };
    requestPerm();
  }, []);
  const camera = React.createRef();
  const [photo, setPhoto] = React.useState(null);
  const [photos, setPhotos] = React.useState([]);
  const [instructText, setInstructText] = React.useState(
    'Take a left side selfie',
  );
  const [loading, setLoading] = React.useState(false);
  const devices = useCameraDevices();
  const navigation = useNavigation();
  const device = devices.front;
  const takePic = async () => {
    const currPhoto = await camera.current.takePhoto({
      qualityPrioritization: 'balanced',
    });
    setPhoto(currPhoto);
  };

  const saveToList = () => {
    const currPhotos = [...photos];
    console.log(currPhotos);
    if (currPhotos.length < 3) {
      currPhotos.push(photo);
      setPhotos(currPhotos);
      console.log(currPhotos);
      if (currPhotos.length === 1) {
        setInstructText('Take a front selfie');
      } else if (currPhotos.length === 2) {
        setInstructText('Take a right side selfie');
      } else if (currPhotos.length === 3) {
        sendToServer(currPhotos);
      }
      setPhoto(null);
    }
  };
  const sendToServer = async currPhotos => {
    console.log('send to server');
    setLoading(true);
    const data = new FormData();
    const username = await AsyncStorage.getItem('username');
    const token = await AsyncStorage.getItem('token');
    if (token && username && currPhotos.length === 3) {
      const imageOne = await imageCompressor.compress(
        'file://' + currPhotos[0].path,
        {
          compressionMethod: 'auto',
        },
      );
      const imageTwo = await imageCompressor.compress(
        'file://' + currPhotos[1].path,
        {
          compressionMethod: 'auto',
        },
      );
      const imageThree = await imageCompressor.compress(
        'file://' + currPhotos[2].path,
        {
          compressionMethod: 'auto',
        },
      );
      data.append('username', username);
      data.append('photos', {
        uri: imageOne,
        name: username + '_left_side.jpg',
        type: 'image/jpeg',
      });
      data.append('photos', {
        uri: imageTwo,
        name: username + '_front_side.jpg',
        type: 'image/jpeg',
      });
      data.append('photos', {
        uri: imageThree,
        name: username + '_right_side.jpg',
        type: 'image/jpeg',
      });
      console.log(data);
      const response = await fetch(CONFIG.SERVER_URL + 'upload-pics', {
        method: 'POST',
        headers: {
          Authorization: token,
        },
        body: data,
      });
      console.log(response);
      if (response.ok) {
        AsyncStorage.setItem('picsUploaded', 'true');
        navigation.replace('Home');
      } else {
        Alert.alert('Error', 'Something went wrong');
        setPhotos([]);
        setInstructText('Take a left side selfie');
      }
    }
    setLoading(false);
  };
  const discardPhoto = () => {
    setPhoto(null);
  };

  if (device == null || loading) {
    return (
      <View style={defaultStyles.loaderContainer}>
        <ActivityIndicator color={'white'} />
      </View>
    );
  }

  return (
    <SafeAreaView style={defaultStyles.flexContainer}>
      {photo ? (
        <View
          style={{
            zIndex: 1,
            flexDirection: 'row',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            padding: 10,
          }}>
          <TouchableOpacity
            style={{
              width: '50%',
              borderRightWidth: 1,
              borderRightColor: 'white',
            }}
            onPress={saveToList}>
            <Text style={{textAlign: 'center'}}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{width: '50%'}} onPress={discardPhoto}>
            <Text style={{textAlign: 'center'}}>Discard</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View
          style={{
            zIndex: 1,
            position: 'absolute',
            top: 0,
            left: 0,
            flex: 1,
            height: '100%',
            width: '100%',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
          <Text
            style={[
              defaultStyles.brandText,
              {backgroundColor: 'rgba(0,0,0,0.3)'},
            ]}>
            {instructText}
          </Text>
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
            onPress={takePic}>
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
      )}
      <Camera
        ref={camera}
        style={{width: '100%', height: '100%', zIndex: 0}}
        device={device}
        isActive={!photo}
        photo={true}
      />
      {photo ? (
        <Image
          source={{uri: 'file://' + photo.path}}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <></>
      )}
    </SafeAreaView>
  );
};

export default TakePictures;
