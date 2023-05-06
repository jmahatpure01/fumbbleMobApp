import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Cross from '../Svgs/Cross';
import CONFIG from '../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FrontFace = ({data, rotate}) => {
  return (
    <TouchableOpacity
      style={styles.frontCard}
      onPress={() => (rotate.value = rotate.value ? 0 : 1)}>
      <ImageBackground
        // source={data.imgSrc}
        source={{uri: `https://fumbble.com/static/${data.thumbnail}`}}
        style={styles.fCardImg}
        imageStyle={{resizeMode: 'stretch'}}>
        {data.id === 1 && (
          <TouchableOpacity
            style={styles.liveBtn}
            // onPress={() => (rotate.value = rotate.value ? 0 : 1)}
          >
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: 12,
                fontFamily: 'Urbanist-Medium',
              }}>
              Live Now
            </Text>
          </TouchableOpacity>
        )}
      </ImageBackground>
    </TouchableOpacity>
  );
};

const BackFace = ({data, rotate}) => {
  const [subscribe, setSubscribe] = useState(false);
  const [token, setToken] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('token').then(token => setToken(token));
  }, []);

  const subscribeRoom = () => {
    fetch(CONFIG.SERVER_URL + 'room-waitlist', {
      method: 'POST',
      headers: {
        Authorization: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        operation: 'subscribe',
        conf_slug: data?.slug,
        is_viewer_only: false,
      }),
    }).then(response => {
      console.log('resp', response);
      setSubscribe(true);
    });
    console.log('subs', subscribe);
  };

  const unsubscribeRoom = () => {
    fetch(CONFIG.SERVER_URL + 'room-waitlist', {
      method: 'POST',
      headers: {
        Authorization: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        operation: 'unsubscribe',
        conf_slug: data?.slug,
        is_viewer_only: false,
      }),
    }).then(response => {
      console.log('resp', response);
      setSubscribe(false);
    });
    console.log('subs', subscribe);
  };

  let getSchedule = new Date(data?.scheduled_at);
  return (
    <TouchableOpacity
      style={[styles.backCard, {width: 124, height: 178}]}
      onPress={() => (rotate.value = rotate.value ? 0 : 1)}>
      <Text style={[styles.backInfo, {color: '#000000'}]}>
        {'@' + data?.username}
        {/* {data.description.userName} */}
      </Text>
      {/* <Text style={[styles.backInfo]}>{data.description.topic}</Text> */}
      <Text style={[styles.backInfo]}>{data?.topic}</Text>
      <Text
        style={[
          styles.backInfo,
          {fontSize: 9, fontFamily: 'Urbanist-Regular'},
        ]}>
        {/* {data.description.date} */}
        {String(getSchedule.getDay()).padStart(2, '0') +
          ' ' +
          getSchedule.toLocaleString('default', {month: 'long'}) +
          ' ' +
          getSchedule.getFullYear() +
          ' ' +
          String(
            getSchedule.toLocaleString('en-US', {
              hour: 'numeric',
              minute: 'numeric',
              hour12: true,
            }),
          ).toLowerCase()}
      </Text>
      <View>
        <Text style={[styles.backInfo, {fontFamily: 'Urbanist-Regular'}]}>
          {data?.subscribers}
        </Text>
        <Text
          style={[
            styles.backInfo,
            {fontSize: 9, fontFamily: 'Urbanist-Regular'},
          ]}>
          people are waiting
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => (subscribe ? unsubscribeRoom() : subscribeRoom())}
        style={[
          styles.backBtn,
          subscribe
            ? {backgroundColor: '#EEEEEE'}
            : {backgroundColor: '#5855D6'},
        ]}>
        {subscribe ? (
          <Cross color="black" style={styles.backBtnImg} />
        ) : (
          <Text style={{color: '#000000', fontSize: 16}}>+</Text>
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
const FlipCard = ({data}) => {
  const spin = useSharedValue(0);
  const frontAnimationStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(spin.value, [0, 1], [0, 180]);
    return {
      transform: [
        {
          rotateY: withTiming(`${spinVal}deg`, {duration: 500}),
        },
      ],
    };
  }, []);

  const backAnimatedStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(spin.value, [0, 1], [180, 360]);
    return {
      transform: [
        {
          rotateY: withTiming(`${spinVal}deg`, {duration: 500}),
        },
      ],
    };
  }, []);
  return (
    <View>
      <Animated.View
        style={[
          {backfaceVisibility: 'hidden', position: 'absolute'},
          frontAnimationStyle,
        ]}>
        <FrontFace data={data} rotate={spin} />
      </Animated.View>
      <Animated.View
        style={[{backfaceVisibility: 'hidden'}, backAnimatedStyle]}>
        <BackFace data={data} rotate={spin} />
      </Animated.View>
      {/* <TouchableOpacity onPress={() => (spin.value = spin.value ? 0 : 1)}>
        <Text style={{color: '#FFFFFF'}}>Press</Text>
      </TouchableOpacity> */}
    </View>
  );
};

export default FlipCard;

const styles = StyleSheet.create({
  frontCard: {
    width: 124,
    height: 178,
    // position: 'absolute',
    zIndex: 10,
    // backfaceVisibility: 'hidden',
  },
  fCardImg: {
    width: '100%',
    height: '100%',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  backCard: {
    // width: '100%',
    // height: '100%',
    padding: 10,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    // backfaceVisibility: 'hidden',
    borderRadius: 11,
    zIndex: -1,
  },
  backInfo: {
    color: '#707070',
    fontFamily: 'Urbanist-Medium',
    fontSize: 12,
    textAlign: 'center',
  },
  backBtn: {
    width: 80,
    height: 22,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backBtnImg: {
    width: 9,
    height: 9,
  },
  activeCard: {
    borderColor: '#5855D6',
    borderWidth: 3,
  },
  liveBtn: {
    width: '75%',
    height: 20,
    backgroundColor: '#5855D6',
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
});
