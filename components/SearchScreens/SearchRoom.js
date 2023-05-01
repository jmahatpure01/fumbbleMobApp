import {Dimensions, FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import SearchBar from '../SearchBar';
import FlipCard from '../Cards/FlipCard';
import CONFIG from '../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
const screenWidth = Dimensions.get('screen').width;

const SearchList = ({data}) => {
  return (
    <View style={{marginBottom: 22, marginHorizontal: 22}}>
      <FlipCard data={data} />
      {/* <Text style={{color: '#FFFFFF', fontSize: 20}}>{data.topic}</Text> */}
    </View>
  );
};
const SearchRoom = () => {
  const [searchItem, setSearchItem] = useState('');
  const [searchData, setSearchData] = useState([]);
  const [token, setToken] = useState('');
  //   const searchData = [
  //     {
  //       id: 1,
  //       imgSrc: require('../../assets/images/eventImg2.png'),
  //       description: {
  //         userName: '@userName',
  //         topic: 'Topic of the Live',
  //         date: '20 April 2023 11:00am',
  //         viewers: '203k',
  //       },
  //     },
  //     {
  //       id: 2,
  //       imgSrc: require('../../assets/images/eventImg2.png'),
  //       description: {
  //         userName: '@userName',
  //         topic: 'Topic of the Live',
  //         date: '20 April 2023 11:00am',
  //         viewers: '204k',
  //       },
  //     },
  //     {
  //       id: 3,
  //       imgSrc: require('../../assets/images/eventImg2.png'),
  //       description: {
  //         userName: '@userName',
  //         topic: 'Topic of the Live',
  //         date: '20 April 2023 11:00am',
  //         viewers: '205k',
  //       },
  //     },
  //     {
  //       id: 4,
  //       imgSrc: require('../../assets/images/eventImg2.png'),
  //       description: {
  //         userName: '@userName',
  //         topic: 'Topic of the Live',
  //         date: '20 April 2023 11:00am',
  //         viewers: '206k',
  //       },
  //     },
  //   ];

  useEffect(() => {
    AsyncStorage.getItem('token').then(token => setToken(token));
  }, []);

  const fetchSearchData = async searchItem => {
    if (searchItem.length >= 3) {
      const response = await fetch(
        CONFIG.SERVER_URL + `search/rooms/0?q=${searchItem}`,
        {
          method: 'GET',
          headers: {
            Authorization: token,
          },
        },
      );
      console.log(response);
      if (response.ok) {
        const json = await response.json();
        console.log('json', json);
        setSearchData(json.results);
      }
    }
  };

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     fetchSearchData();
  //     console.log('search data', [searchData]);
  //     console.log('search item', searchData[0]?.results[0]?.topic);
  //   }, 500);

  //   return () => clearTimeout(timer);
  // }, [searchItem]);
  return (
    <View style={styles.container}>
      <SearchBar
        // value={searchItem}
        handleChange={value => fetchSearchData(value)}
        placeHolderText="event name"
      />
      <View style={{marginTop: 36, paddingBottom: 85}}>
        <FlatList
          data={searchData}
          keyExtractor={item => item.id}
          numColumns={2}
          renderItem={({item}) => <SearchList data={item} />}
          showsVerticalScrollIndicator={false}
          bounces={false}
        />
      </View>
    </View>
  );
};

export default SearchRoom;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    marginTop: 70,
    alignItems: 'center',
  },
});
