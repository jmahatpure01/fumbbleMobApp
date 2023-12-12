import {
  Dimensions,
  StyleSheet,
  Text,
  View,
  Pressable,
  Image,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Video from 'react-native-video';
import defaultStyles from '../../styles/default.style';
import {useNavigation} from '@react-navigation/native';
const screenHeight = Dimensions.get('window').height;

const ReelPlayer = ({
  data,
  id,
  currentPlaying,
  loading,
  loadHandler,
  // getProfileImgLink,
}) => {
  const navigation = useNavigation();
  const [index, setIndex] = useState(null);
  // const [loading, setLoading] = useState(false);
  useEffect(() => {
    console.log('vid data', data);
    setIndex(id);
  }, []);

  const handleBuffer = meta => {
    // console.log(meta.isBuffering);
    // setLoading(meta.isBuffering);
    console.log('loading', loading);
  };
  return (
    <View
      style={[
        {
          height: screenHeight,
        },
      ]}>
      {loading ? (
        <View style={defaultStyles.loaderContainer}>
          <ActivityIndicator color={'white'} />
        </View>
      ) : (
        <Video
          // source={data?.link}
          source={{uri: data?.path}}
          paused={currentPlaying === id ? false : true} // make it start
          resizeMode="cover"
          style={styles.backgroundVideo} // any style you want
          repeat={true}
          // onLoad={() => setLoading(true)}
          // onEnd={() => setLoading(false)}
          // onLoadStart={() => loadHandler(true)}
          // onLoadEnd={() => loadHandler(false)}
          // onBuffer={handleBuffer}
        />
      )}
      {/* <Text>{data?.description}</Text> */}
      <View
        style={{
          width: '100%',
          maxHeight: 100,
          padding: 10,
          // borderWidth: 1,
          // borderColor: 'red',
        }}>
        <Pressable
          style={{flexDirection: 'row', alignItems: 'center'}}
          onPress={() =>
            navigation.navigate('UserInfo', {
              // name: data?.name,
              userName: data?.creator_username,
              picUrl: data?.pic_url,
              token: data?.creator_id,
            })
          }>
          {!!data?.pic_url ? (
            <Image source={{uri: data?.pic_url}} style={styles.profileImg} />
          ) : (
            <Image
              source={require('../../assets/images/profileImg1.png')}
              style={styles.profileImg}
            />
          )}
          <Text style={{marginLeft: 10, color: '#ffffff'}}>
            {data?.creator_username}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default ReelPlayer;

const styles = StyleSheet.create({
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  profileImg: {
    width: 30,
    height: 30,
    borderRadius: 15,
    resizeMode: 'contain',
  },
});
