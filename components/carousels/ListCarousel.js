import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {FlatList} from 'react-native-gesture-handler';
import FlippingCard from '../Cards/FlippingCard';
import FlipCard from '../Cards/FlipCard';

const ListCarousel = ({data}) => {
  const listCarouselData = [
    {
      id: 1,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '203k',
      },
    },
    {
      id: 2,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '203k',
      },
    },
    {
      id: 3,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '203k',
      },
    },
    {
      id: 4,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '203k',
      },
    },
    {
      id: 5,
      imgSrc: require('../../assets/images/profileImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '203k',
      },
    },
  ];
  return (
    <FlatList
      data={data}
      // renderItem={({item}) => <FlippingCard data={item} />}
      renderItem={({item}) => <FlipCard data={item} />}
      keyExtractor={item => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{flex: 1, marginHorizontal: 15}}
      ItemSeparatorComponent={() => <View style={{width: 10}} />}
      //   bounces={false}
    />
  );
};

export default ListCarousel;

const styles = StyleSheet.create({});
