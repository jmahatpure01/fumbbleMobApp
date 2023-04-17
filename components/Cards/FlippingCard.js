import {Image, StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {useEffect} from 'react';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const FlippingCard = ({data}) => {
  const spin = useSharedValue(0);
  const frontAnimationStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(spin.value, [0, 1], [0, 180]);
    return {
      transform: [
        {
          rotateY: withTiming(`${spinVal}deg`, {duration: 500}),
        },
      ],
      backfaceVisibility: 'hidden',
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
    <>
      <TouchableOpacity
        onPress={() => (spin.value = spin.value ? 0 : 1)}
        style={styles.container}>
        <Animated.View style={[styles.frontCard, frontAnimationStyle]}>
          {/* <Image
            source={require('../../assets/images/profileImg2.png')}
            style={styles.fCardImg}
          /> */}
          {data.imgSrc && (
            <Image source={data.imgSrc} style={styles.fCardImg} />
          )}
        </Animated.View>
        <Animated.View style={[styles.backCard, backAnimatedStyle]}>
          <Text style={[styles.backInfo, {color: '#000000'}]}>
            {data.description.userName}
          </Text>
          <Text style={[styles.backInfo]}>{data.description.topic}</Text>
          <Text
            style={[
              styles.backInfo,
              {fontSize: 9, fontFamily: 'Urbanist-Regular'},
            ]}>
            {data.description.date}
          </Text>
          <View>
            <Text style={[styles.backInfo, {fontFamily: 'Urbanist-Regular'}]}>
              {data.description.viewers}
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
            style={styles.backBtn}
            onPress={() => (spin.value = spin.value ? 0 : 1)}>
            <Image
              source={require('../../assets/cross_black.png')}
              style={styles.backBtnImg}
            />
          </TouchableOpacity>
        </Animated.View>
      </TouchableOpacity>
    </>
  );
};

export default FlippingCard;

const styles = StyleSheet.create({
  container: {
    width: 124,
    height: 178,
  },
  frontCard: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    borderRadius: 11,
  },
  backCard: {
    width: '100%',
    height: '100%',
    padding: 10,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    backfaceVisibility: 'hidden',
    borderRadius: 11,
  },
  fCardImg: {
    width: '100%',
    height: '100%',
    borderRadius: 11,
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
    backgroundColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backBtnImg: {
    width: 9,
    height: 9,
  },
});
