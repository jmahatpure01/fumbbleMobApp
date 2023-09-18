import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import ReelPlayer from '../components/ReelPlayer/ReelPlayer';
import CONFIG from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import defaultStyles from '../styles/default.style';
import Video from 'react-native-video';

const Reels = () => {
  const [currentPlaying, setCurrentPlaying] = useState(0);
  const [loading, setLoading] = useState(false);
  const [reelsData, setReelsData] = useState([]);
  //   const data = [
  //     {
  //       id: 1,
  //       description: 'some captions',
  //       link: require('../../assets/videos/gymmm.mp4'),
  //     },
  //     {
  //       id: 2,
  //       description: 'some captions',
  //       link: require('../../assets/videos/Oppenheimer.mp4'),
  //     },
  //     {
  //       id: 3,
  //       description: 'some captions',
  //       link: require('../../assets/videos/ssspidermonn.mp4'),
  //     },
  //   ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const token = await AsyncStorage.getItem('token');
    const response = await fetch(CONFIG.SERVER_URL + 'videos', {
      method: 'GET',
      headers: {
        Authorization: token,
      },
    });
    console.log('resp', response);
    if (response.ok) {
      setLoading(false);
      const json = await response.json();
      console.log('json', json.data);
      setReelsData(json.data);
      console.log('reels data', reelsData);
    } else {
      console.log(response);
    }
  };

  if (loading) {
    return (
      <View style={defaultStyles.loaderContainer}>
        <ActivityIndicator color={'white'} />
      </View>
    );
  }

  return (
    <View style={{height: Dimensions.get('window').height}}>
      <FlatList
        data={reelsData}
        renderItem={({item, index}) => (
          <ReelPlayer data={item} id={index} currentPlaying={currentPlaying} />
        )}
        pagingEnabled={true}
        showsVerticalScrollIndicator={false}
        decelerationRate={'fast'}
        onScroll={e =>
          setCurrentPlaying(
            e.nativeEvent.contentOffset.y.toFixed(0) /
              Dimensions.get('window').height,
          )
        }
        style={{height: '100%'}}
      />
      {/* <Video
        // source={data?.link}
        source={{
          uri: reelsData[0].path,
        }}
        // paused={currentPlaying === id ? false : true} // make it start
        paused={false} // make it start
        resizeMode="cover"
        style={styles.backgroundVideo} // any style you want
        repeat={true}
      /> */}
    </View>
  );
};

export default Reels;

const styles = StyleSheet.create({
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
});
