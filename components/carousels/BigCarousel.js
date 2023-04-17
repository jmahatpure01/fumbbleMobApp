import {StyleSheet, Text, View, Image} from 'react-native';
import React, {useState} from 'react';
import {FlatList} from 'react-native-gesture-handler';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

// const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);
const cardLength = 232;
const cardSpacing = 20;
const sideCardWidth = 45;

const BigCard = ({data, index, dataSize, scroll}) => {
  const size = useSharedValue(0.85);
  const inputRange = [
    (index - 1) * cardLength,
    index * cardLength,
    (index + 1) * cardLength,
  ];

  size.value = interpolate(
    scroll,
    inputRange,
    [0.85, 1, 0.85],
    Extrapolate.CLAMP,
  );

  const cardStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scaleY: size.value,
        },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        styles.card,
        cardStyle,
        {
          marginLeft: index === 0 ? sideCardWidth : cardSpacing,
          marginRight: index === dataSize - 1 ? sideCardWidth : cardSpacing,
        },
      ]}>
      <Image
        source={data.imgSrc}
        style={{width: '100%', height: '100%', borderRadius: 11}}
      />
    </Animated.View>
  );
};

const BigCarousel = () => {
  const [scrollX, setScrollX] = useState(0);
  const bigCarouselData = [
    {
      id: 1,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: 'asda',
    },
    {
      id: 2,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: 'adas',
    },
    {
      id: 3,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: 'adsd',
    },
    {
      id: 4,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: 'adasd',
    },
    {
      id: 5,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: 'asdasd',
    },
  ];

  return (
    <Animated.View>
      <Animated.FlatList
        data={bigCarouselData}
        renderItem={({item, index}) => (
          <BigCard
            data={item}
            index={index}
            dataSize={bigCarouselData.length}
            scroll={scrollX}
          />
        )}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={232}
        decelerationRate={0}
        onScroll={event => {
          setScrollX(event.nativeEvent.contentOffset.x);
        }}
        snapToAlignment={'start'}
      />
    </Animated.View>
  );
};

export default BigCarousel;

const styles = StyleSheet.create({
  card: {
    height: 334,
    width: cardLength,
    // borderRadius: 11,
  },
});
