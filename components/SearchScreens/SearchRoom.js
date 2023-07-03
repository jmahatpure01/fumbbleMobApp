import {Dimensions, FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import SearchBar from '../SearchBar';
import FlipCard from '../Cards/FlipCard';
import CONFIG from '../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FloatingButtonBar from '../FloatingButtonBar';
import Button from '../Button';
import Logo from '../Svgs/Logo';
import Profile from '../Svgs/Profile';
import {useNavigation, useRoute} from '@react-navigation/native';
import RoundButton from '../BottomTab/components/RoundButton';
import Mic from '../Svgs/Mic';
import ArrowLeft from '../Svgs/ArrowLeft';
import Cross from '../Svgs/Cross';
import {debounce} from 'lodash';
import SpeechToText from '../SpeechToText';
import NewFlipCard from '../Cards/NewFlipCard';
const screenWidth = Dimensions.get('screen').width;

const SearchList = ({data, activeCard, cardIdHandler}) => {
  return (
    <View style={{marginBottom: 22, marginHorizontal: 22}}>
      {/* <FlipCard data={data} /> */}
      <NewFlipCard
        data={data}
        activeCard={activeCard}
        cardIdHandler={cardIdHandler}
      />
      {/* <Text style={{color: '#FFFFFF', fontSize: 20}}>{data.topic}</Text> */}
    </View>
  );
};
const SearchRoom = () => {
  const navigation = useNavigation();
  const [searchItem, setSearchItem] = useState('');
  const [searchData, setSearchData] = useState([]);
  const [token, setToken] = useState('');
  const [voiceSearch, setVoiceSearch] = useState('');
  const [activeCard, setActiveCard] = useState(null);
  const handleCardPress = id => {
    setActiveCard(id);
  };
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

  const handleToggleBtn = nextRoute => {
    navigation.replace(nextRoute);
  };

  const router = useRoute();
  // useEffect(() => {
  //   console.log('nav', router.name);
  // }, []);

  const delayFetchData = debounce(value => fetchSearchData(value), 500);
  return (
    <View style={styles.container}>
      <SearchBar
        value={voiceSearch}
        handleChange={delayFetchData}
        placeHolderText="event name"
      />
      <View style={{marginTop: 36, paddingBottom: 85}}>
        <FlatList
          data={searchData}
          keyExtractor={item => item.id}
          numColumns={2}
          renderItem={({item}) => (
            <SearchList
              data={item}
              activeCard={activeCard}
              cardIdHandler={handleCardPress}
            />
          )}
          showsVerticalScrollIndicator={false}
          bounces={false}
        />
      </View>
      <FloatingButtonBar>
        <View style={styles.tabbarContainer}>
          <View style={styles.btnRow}>
            <Button
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                backgroundColor:
                  router.name === 'SearchRoom' ? '#5855D6' : '#000000',
                width: router.name === 'SearchRoom' ? '45%' : '55%',
                padding: 4,
                borderTopRightRadius: router.name === 'SearchRoom' ? 19 : 0,
                borderBottomRightRadius: router.name === 'SearchRoom' ? 19 : 0,
                zIndex: router.name === 'SearchRoom' ? 2 : 1,
              }}
              // eslint-disable-next-line react-native/no-inline-styles
              onPress={() => handleToggleBtn('SearchRoom')}>
              <Logo color="white" />
            </Button>
            <Button
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                backgroundColor:
                  router.name === 'SearchRoom' ? '#000000' : '#5855D6',
                width: router.name === 'SearchRoom' ? '55%' : '45%',
                padding: 4,
                marginLeft: -10,
                borderTopLeftRadius: router.name === 'SearchRoom' ? 0 : 19,
                borderBottomLeftRadius: router.name === 'SearchRoom' ? 0 : 19,
                zIndex: router.name === 'SearchRoom' ? 1 : 2,
              }}
              // eslint-disable-next-line react-native/no-inline-styles
              onPress={() => handleToggleBtn('SearchUser')}>
              <Profile color="#FFFFFF" />
            </Button>
          </View>
          <SpeechToText
            handleSpeech={result => setVoiceSearch(result.value[0])}
          />
          <RoundButton>
            <ArrowLeft color="white" style={styles.icon} />
          </RoundButton>
          <RoundButton handlePress={() => navigation.navigate('Home')}>
            <Cross color="white" style={styles.icon} />
          </RoundButton>
        </View>
      </FloatingButtonBar>
    </View>
  );
};

export default SearchRoom;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    marginTop: 70,
    alignItems: 'center',
    flex: 1,
  },
  tabbarContainer: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btnRow: {
    flexDirection: 'row',
    width: '55%',
    height: '100%',
  },
  icon: {
    width: 14,
    height: 14,
  },
});
