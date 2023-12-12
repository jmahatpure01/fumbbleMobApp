import {
  StyleSheet,
  Text,
  Image,
  View,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import Tick from '../Svgs/Tick';

const {screenHeight, screenWidth} = Dimensions.get('screen');

const SaveReels = () => {
  const navigation = useNavigation();
  const [saveForDuration, setSaveForDuration] = useState(null);
  const savedReels = [
    {
      id: 1,
      textInfo: 'Ankita Sharma (1)',
      img: require('../../assets/images/makmPhotograp.png'),
    },
    {
      id: 2,
      textInfo: '20 Nov 2020',
      img: require('../../assets/images/sakshamGan.png'),
    },
    {
      id: 3,
      textInfo: '22 Nov 2021',
      img: require('../../assets/images/carlosTorres.png'),
    },
  ];

  const saveForDurationHandler = duration => {
    setSaveForDuration(duration);
    // if (saveForDuration === duration) {
    //   setSaveForDuration(null);
    // }
  };

  // useEffect(() => {
  //   console.log('duration', saveForDuration);
  // }, [saveForDuration]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{
        // borderColor: 'red',
        // borderWidth: 1,
        backgroundColor: '#FFFFFF',
        // paddingVertical: '20%',
      }}>
      <View
        style={[
          styles.contentContainer,
          {marginTop: '15%', marginBottom: '10%'},
        ]}>
        <Pressable
          style={styles.imgContainer}
          onPress={() => saveForDurationHandler('single')}>
          <View>
            <Image
              source={require('../../assets/images/carlosTorres.png')}
              style={styles.img}
            />
            {saveForDuration === 'single' && (
              <Pressable
                style={styles.overlay}
                onPress={() => saveForDurationHandler(null)}>
                <Tick height={20} width={12} />
              </Pressable>
            )}
          </View>
          <Text style={styles.txtInfo}>Save this reel</Text>
          <Text style={styles.size}>720 KB</Text>
        </Pressable>
        <Pressable
          style={styles.imgContainer}
          onPress={() => saveForDurationHandler('halfHour')}>
          <View>
            <Image
              source={require('../../assets/images/jyotirMoy.png')}
              style={styles.img}
            />
            {saveForDuration === 'halfHour' && (
              <Pressable
                style={styles.overlay}
                onPress={() => saveForDurationHandler(null)}>
                <Tick height={20} width={12} />
              </Pressable>
            )}
          </View>
          <Text style={styles.txtInfo}>Save for 30 Min</Text>
          <Text style={styles.size}>30 MB</Text>
        </Pressable>
        <Pressable
          style={styles.imgContainer}
          onPress={() => saveForDurationHandler('oneHour')}>
          <View>
            <Image
              source={require('../../assets/images/dollarGill.png')}
              style={styles.img}
            />
            {saveForDuration === 'oneHour' && (
              <Pressable
                style={styles.overlay}
                onPress={() => saveForDurationHandler(null)}>
                <Tick height={20} width={12} />
              </Pressable>
            )}
          </View>
          <Text style={styles.txtInfo}>Save for 60 Min</Text>
          <Text style={styles.size}>100 MB</Text>
        </Pressable>
      </View>
      <Text
        style={{
          textAlign: 'center',
          fontSize: 16,
          marginVertical: 30,
          fontFamily: 'WorkSans-Medium',
          color: '#000000',
        }}>
        Saved
      </Text>
      <View style={styles.contentContainer}>
        {savedReels.map(items => {
          return (
            <Pressable style={styles.imgContainer}>
              <Image source={items.img} style={styles.img} />
              <Text style={styles.txtInfo}>{items.textInfo}</Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
};

export default SaveReels;

const styles = StyleSheet.create({
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    // borderColor: 'green',
    // borderWidth: 1,
  },
  imgContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  img: {
    width: 52,
    height: 52,
    resizeMode: 'contain',
    borderRadius: 26,
  },
  txtInfo: {
    fontSize: 12,
    fontFamily: 'Urbanist-Medium',
    color: '#000000',
  },
  size: {
    color: '#707070',
    fontSize: 12,
    fontFamily: 'Urbanist-Medium',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent black overlay
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 26,
  },
});
