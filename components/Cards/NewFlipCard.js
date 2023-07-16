import React, {useState, useEffect, useRef} from 'react';
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Pressable,
  Animated,
} from 'react-native';
import Cross from '../Svgs/Cross';
import Plus from '../Svgs/Plus';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CONFIG from '../../config';

const NewFlipCard = ({
  data,
  checkFunc,
  isRoomSubscribed,
  cardIdHandler,
  activeCard,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnimation = useRef(new Animated.Value(0)).current;
  const [isSubscribed, setIsSubscribe] = useState(false);
  const [token, setToken] = useState('');
  useEffect(() => {
    AsyncStorage.getItem('token').then(token => setToken(token));
    // setIsSubscribe(data?.is_auth_user_subscribed)
    console.log('fc data', data);
  }, []);

  useEffect(() => {
    if (data?.slug === activeCard) {
      setIsFlipped(true);
    } else {
      setIsFlipped(false);
    }
  }, [activeCard]);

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

  useEffect(() => {
    const flipValue = isFlipped ? 1 : 0;
    Animated.timing(flipAnimation, {
      toValue: flipValue,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [isFlipped]);

  const frontInterpolate = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = {
    transform: [{rotateY: frontInterpolate}],
  };

  const backAnimatedStyle = {
    transform: [{rotateY: backInterpolate}],
  };

  const handleFlip = () => {
    cardIdHandler(data?.slug);
    setIsFlipped(!isFlipped);
  };

  let getSchedule = new Date(data?.scheduled_at);
  return (
    <TouchableOpacity style={styles.container} onPress={handleFlip}>
      <Animated.View style={[styles.cardContainer, frontAnimatedStyle]}>
        <ImageBackground
          // source={data.imgSrc}
          source={{uri: `https://fumbble.com/static/${data?.thumbnail}`}}
          style={styles.fCardImg}
          imageStyle={{resizeMode: 'stretch'}}>
          {data?.id === 1 && (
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
      </Animated.View>
      <Animated.View
        style={[styles.cardContainer, styles.backFace, backAnimatedStyle]}>
        <Text
          style={[
            styles.backInfo,
            {
              color: '#000000',
              fontFamily: 'WorkSans-Medium',
              fontWeight: '700',
            },
          ]}>
          {'@' + data?.username}
          {/* {data.description.userName} */}
        </Text>
        {/* <Text style={[styles.backInfo]}>{data.description.topic}</Text> */}
        <Text style={[styles.backInfo]}>{data?.topic}</Text>
        <Text
          style={[
            styles.backInfo,
            {fontSize: 9, fontFamily: 'WorkSans-Regular'},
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
          <Text style={[styles.backInfo, {fontFamily: 'WorkSans-Regular'}]}>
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
        {isFlipped && (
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
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContainer: {
    width: 124,
    height: 178,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
  },
  fCardImg: {
    width: '100%',
    height: '100%',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  backFace: {
    position: 'absolute',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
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

export default NewFlipCard;
