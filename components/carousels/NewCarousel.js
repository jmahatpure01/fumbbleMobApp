import {Dimensions, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useRef} from 'react';
import Carousel, {ParallaxImage} from 'react-native-snap-carousel';
import {useNavigation} from '@react-navigation/native';

const screenWidth = Dimensions.get('screen').width;

const NewCarousel = ({data, role}) => {
  const navigation = useNavigation();
  const [carouselData, setCarouselData] = React.useState([]);
  React.useEffect(() => {
    if (!data) return;
    setCarouselData(data);
    console.log('ca data1', data);
  }, [data]);

  //   const carouselRef = useRef(null);

  //   const goForward = () => {
  //     carouselRef.current.snapToNext();
  //   };

  const renderItem = ({item, index}, parallaxProp) => {
    return (
      <Pressable
        style={styles.item}
        onPress={() =>
          navigation.navigate('Room', {
            id: item?.slug,
            details: item,
            role: role,
          })
        }>
        {/* <Text style={{color: 'white'}}>{item.thumbnail}</Text> */}
        <ParallaxImage
          source={{uri: `https://fumbble.com/static/${item.thumbnail}`}}
          containerStyle={styles.imageContainer}
          style={styles.image}
          parallaxFactor={0.4}
          {...parallaxProp}
        />
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <Carousel
        loop={true}
        // ref={carouselRef}
        sliderWidth={screenWidth}
        sliderHeight={224}
        itemWidth={screenWidth - 150}
        data={data}
        renderItem={renderItem}
        hasParallaxImages={true}
        // firstItem={2}
        enableSnap={true}
      />
    </View>
  );
};

export default NewCarousel;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    width: screenWidth - 150,
    height: 334,
  },
  imageContainer: {
    flex: 1,
    marginBottom: Platform.select({ios: 0, android: 1}), // Prevent a random Android rendering issue
    backgroundColor: 'black',
    borderRadius: 11,
    marginHorizontal: 4,
  },
  image: {
    resizeMode: 'contain',
  },
});
