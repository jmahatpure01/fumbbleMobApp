import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Pressable,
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
import Plus from '../Svgs/Plus';

const FrontFace = ({data, rotate}) => {
  const [backcardVisible, setBackcardVisible] = useState(false);
  const handleFrontCard = () => {
    rotate.value = rotate.value ? 0 : 1;
    setBackcardVisible(true);
    console.log('front card pressed', backcardVisible);
  };
  return (
    <TouchableOpacity
      style={[styles.frontCard, backcardVisible && {zIndex: -1}]}
      // onPress={() => (rotate.value = rotate.value ? 0 : 1)}
      onPress={() => handleFrontCard()}>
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

const BackFace = ({
  data,
  rotate,
  checkFunc,
  activeCardId,
  activeCardHandler,
  isRoomSubscribed,
}) => {
  const [isSubscribed, setIsSubscribe] = useState(false);
  const [token, setToken] = useState('');
  const [showBtn, setshowBtn] = useState(false);
  const backCardId = data?.slug;
  useEffect(() => {
    AsyncStorage.getItem('token').then(token => setToken(token));
    // setIsSubscribe(data?.is_auth_user_subscribed)
    console.log('bcid', backCardId);
    console.log('fc data', data);
  }, []);

  useEffect(() => {
    console.log('status', data?.is_auth_user_subscribed);
    if (data.is_auth_user_subscribed === undefined) {
      setIsSubscribe(isRoomSubscribed);
    } else {
      setIsSubscribe(data?.is_auth_user_subscribed);
    }
  }, [data?.is_auth_user_subscribed]);

  const subscribeRoom = subStatus => {
    fetch(CONFIG.SERVER_URL + 'room-waitlist', {
      method: 'POST',
      headers: {
        Authorization: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        operation: subStatus,
        conf_slug: data?.slug,
        is_viewer_only: false,
      }),
    }).then(response => {
      console.log('resp', subStatus, response);
      setIsSubscribe(!isSubscribed);
      checkFunc();
    });
    // isSubscribed
    //   ? console.log('unsubscribed', subStatus)
    //   : console.log('subscribed', subStatus);
  };

  const handleBackcard = id => {
    // console.log('id', id);
    activeCardHandler(id);
    setshowBtn(!showBtn);
    rotate.value = rotate.value ? 0 : 1;
    // console.log('back card pressed');
  };
  let getSchedule = new Date(data?.scheduled_at);
  return (
    <Pressable
      style={[styles.backCard, {width: 124, height: 178}]}
      // onPress={() => (rotate.value = rotate.value ? 0 : 1)}
      onPress={() => handleBackcard(data.slug)}>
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
      {showBtn && (
        <TouchableOpacity
          onPress={() =>
            isSubscribed
              ? subscribeRoom('unsubscribe')
              : subscribeRoom('subscribe')
          }
          // onPress={() => console.log('cp')}
          style={[
            styles.backBtn,
            isSubscribed
              ? {backgroundColor: '#EEEEEE'}
              : {backgroundColor: '#5855D6'},
          ]}>
          {isSubscribed ? (
            <Cross color="black" style={styles.backBtnImg} />
          ) : (
            <Plus color="white" style={{width: 15, height: 15}} />
          )}
        </TouchableOpacity>
      )}
    </Pressable>
  );
};
const FlipCard = ({
  data,
  checkFunc,
  carouselCardId,
  carouselCardIdHandler,
  isRoomSubscribed,
}) => {
  // const [backcardId, setBackcardId] = useState(null);
  const [activeCardId, setActiveCardId] = useState('');

  // const handleFlip = (id, rotate) => {
  //   // const isCardId
  //   // setBackcardId(prevValue => (prevValue ? null : data?.slug));
  //   setBackcardId(id);
  //   console.log('id', id);
  //   console.log('bci', backcardId);
  //   if (backcardId === id) {
  //     // rotate.value = rotate.value ? 0 : 1;
  //     rotate.value = 1;
  //     console.log('same');
  //   } else {
  //     rotate.value = 0;
  //     console.log('!same');
  //   }
  // };

  const spin = useSharedValue(0);
  const frontAnimationStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(spin.value, [0, 1], [0, 180]);
    return {
      transform: [
        {
          rotateY: withTiming(`${spinVal}deg`, {duration: 300}),
        },
      ],
    };
  }, []);

  const backAnimatedStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(spin.value, [0, 1], [180, 360]);
    return {
      transform: [
        {
          rotateY: withTiming(`${spinVal}deg`, {duration: 300}),
        },
      ],
    };
  }, []);
  return (
    <View>
      <Animated.View style={[{position: 'absolute'}, frontAnimationStyle]}>
        <FrontFace data={data} rotate={spin} />
      </Animated.View>
      <Animated.View
        style={[{backfaceVisibility: 'hidden'}, backAnimatedStyle]}>
        <BackFace
          data={data}
          rotate={spin}
          checkFunc={checkFunc}
          isRoomSubscribed={isRoomSubscribed}
          // handleFlip={() => handleFlip(data.slug, spin)}
          // carouselCardIdHandler={carouselCardIdHandler}
          activeCardId={activeCardId}
          activeCardHandler={setActiveCardId}
        />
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
    // zIndex: 10,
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
    // zIndex: -1,
    // display: 'none',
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
