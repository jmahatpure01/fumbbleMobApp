import {Dimensions, StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import SearchBar from '../SearchBar';
import {FlatList} from 'react-native-gesture-handler';
const screenWidth = Dimensions.get('screen').width;

const SearchList = ({data}) => {
  return (
    <View style={styles.listContainer}>
      <Image source={data.imageSource} style={styles.searchImg} />
      <Text style={styles.searchItem}>{data.userName}</Text>
    </View>
  );
};
const SearchUser = () => {
  const searchData = [
    {
      id: 1,
      imageSource: require('../../assets/images/profileImg2.png'),
      userName: 'username',
    },
    {
      id: 2,
      imageSource: require('../../assets/images/profileImg2.png'),
      userName: 'username 1',
    },
    {
      id: 3,
      imageSource: require('../../assets/images/profileImg2.png'),
      userName: 'username 2',
    },
  ];
  return (
    <View style={styles.container}>
      <SearchBar />
      <View style={{marginTop: 28}}>
        <FlatList
          data={searchData}
          renderItem={({item}) => <SearchList data={item} />}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default SearchUser;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    marginTop: 70,
    alignItems: 'center',
  },
  listContainer: {
    flexDirection: 'row',
    width: screenWidth * 0.78,
    alignItems: 'center',
    marginBottom: 20,
  },
  searchImg: {
    width: 52,
    height: 52,
    borderRadius: 26,
    resizeMode: 'contain',
  },
  searchItem: {
    color: '#FFFFFF',
    fontFamily: 'Urbanist-Medium',
    fontSize: 12,
    marginLeft: 12,
  },
});
