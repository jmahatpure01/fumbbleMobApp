import {Dimensions, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import Video from 'react-native-video';
const screenHeight = Dimensions.get('window').height;

const ReelPlayer = ({data, id, currentPlaying}) => {
  const [index, setIndex] = useState(null);
  useEffect(() => {
    setIndex(id);
  }, []);
  return (
    <View
      style={[
        {
          height: screenHeight,
        },
        // data?.id % 2 === 0
        //   ? {backgroundColor: 'cyan'}
        //   : {backgroundColor: 'green'},
      ]}>
      <Video
        // source={data?.link}
        source={{uri: data?.path}}
        paused={currentPlaying === id ? false : true} // make it start
        resizeMode="cover"
        style={styles.backgroundVideo} // any style you want
        repeat={true}
      />
      {/* <Text>{data?.description}</Text> */}
      <Text>{screenHeight}</Text>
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
});
