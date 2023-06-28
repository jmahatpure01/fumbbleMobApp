import {StyleSheet, Text, View} from 'react-native';
import React, {useState, useEffect} from 'react';
import {FlatList} from 'react-native-gesture-handler';
import FlippingCard from '../Cards/FlippingCard';
import FlipCard from '../Cards/FlipCard';
import NewFlipCard from '../Cards/NewFlipCard';

const ListCarousel = ({data, checkFunc}) => {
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

  const [activeCard, setActiveCard] = useState(null);
  const handleCardPress = id => {
    setActiveCard(id);
  };

  useEffect(() => {
    console.log('acid', activeCard);
  }, [activeCard]);
  return (
    <FlatList
      data={data}
      // renderItem={({item}) => <FlippingCard data={item} />}
      renderItem={({item}) => (
        // <FlipCard
        //   data={item}
        //   checkFunc={checkFunc}
        //   // carouselCardId={carouselCardId}
        //   // carouselCardIdHandler={setCarouselCardId}
        // />
        <NewFlipCard
          data={item}
          checkFunc={checkFunc}
          cardIdHandler={handleCardPress}
        />
      )}
      keyExtractor={item => item?.slug}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{flex: 1, marginHorizontal: 15}}
      ItemSeparatorComponent={() => <View style={{width: 10}} />}
      // ListFooterComponent={<View>
      //   <Text style={{color:'white'}}>Load More</Text>
      // </View>}
      // onEndReached={()=>setCurrentPage(currentPage+1)}
      // onEndReachedThreshold={1}
      //   bounces={false}
    />
  );
};

export default ListCarousel;

const styles = StyleSheet.create({});
