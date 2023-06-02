import {useNavigation} from '@react-navigation/native';
import React, {Component} from 'react';
import {
  ScrollView,
  Animated,
  View,
  ImageBackground,
  Dimensions,
  Image,
  TouchableOpacity,
} from 'react-native';

const OFFSET = 45;
const ITEM_WIDTH = Dimensions.get('window').width - OFFSET * 2.5;
const ITEM_HEIGHT = 334;

// const cards = [
//   {
//     id: 1,
//     imgSrc: require('../../assets/images/profileImg2.png'),
//     description: 'asda',
//   },
//   {
//     id: 2,
//     imgSrc: require('../../assets/images/profileImg2.png'),
//     description: 'adas',
//   },
//   {
//     id: 3,
//     imgSrc: require('../../assets/images/profileImg2.png'),
//     description: 'adsd',
//   },
//   {
//     id: 4,
//     imgSrc: require('../../assets/images/profileImg2.png'),
//     description: 'adasd',
//   },
//   {
//     id: 5,
//     imgSrc: require('../../assets/images/profileImg2.png'),
//     description: 'asdasd',
//   },
// ];

export default function Carousel({data}) {
  const navigation = useNavigation();
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const [carouselData, setCarouselData] = React.useState([]);
  React.useEffect(() => {
    if (!data) return;
    setCarouselData(data);
    console.log('ca data1', data);
  }, [data]);
  return (
    <View style={{flex: 1, backgroundColor: 'black'}}>
      <ScrollView
        horizontal={true}
        decelerationRate={0}
        snapToInterval={ITEM_WIDTH}
        showsHorizontalScrollIndicator={false}
        bounces={false}
        disableIntervalMomentum
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {x: scrollX}}}],
          {useNativeDriver: false},
        )}
        scrollEventThrottle={16}>
        {!!carouselData?.length &&
          carouselData?.map((item, idx) => {
            const inputRange = [
              (idx - 1) * ITEM_WIDTH,
              idx * ITEM_WIDTH,
              (idx + 1) * ITEM_WIDTH,
            ];

            const translate = scrollX.interpolate({
              inputRange,
              outputRange: [0.85, 1, 0.85],
            });

            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.5, 1, 0.5],
            });

            // console.log('hsh', item?.slug);

            return (
              <Animated.View
                key={item?.slug}
                style={{
                  width: ITEM_WIDTH,
                  height: ITEM_HEIGHT,
                  marginLeft: idx === 0 ? OFFSET : undefined,
                  marginRight:
                    idx === carouselData.length - 1 ? OFFSET : undefined,
                  opacity: opacity,
                  transform: [{scale: translate}],
                  borderRadius: 11,
                }}>
                <TouchableOpacity
                  style={{
                    width: '100%',
                    height: '100%',
                  }}
                  onPress={() =>
                    navigation.navigate('Room', {
                      id: item?.username,
                      details: item?.slug,
                      // role: item.role,
                    })
                  }>
                  <Image
                    // source={item.imgSrc}
                    source={{
                      uri: item.thumbnail
                        ? `https://fumbble.com/static/${item.thumbnail}`
                        : '',
                    }}
                    style={{
                      width: '100%',
                      height: '100%',
                      resizeMode: 'contain',
                    }}
                  />
                </TouchableOpacity>
              </Animated.View>
            );
          })}
      </ScrollView>
    </View>
  );
}
