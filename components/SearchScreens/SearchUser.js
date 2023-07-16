import {
  Dimensions,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import SearchBar from '../SearchBar';
import {FlatList} from 'react-native-gesture-handler';
import FloatingButtonBar from '../FloatingButtonBar';
import Button from '../Button';
import Profile from '../Svgs/Profile';
import Mic from '../Svgs/Mic';
import ArrowLeft from '../Svgs/ArrowLeft';
import Cross from '../Svgs/Cross';
import Logo from '../Svgs/Logo';
import RoundButton from '../BottomTab/components/RoundButton';
import {useNavigation, useRoute} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CONFIG from '../../config';
import {debounce} from 'lodash';
import SpeechToText from '../SpeechToText';
import Voice from '@react-native-voice/voice';
import Verified from '../Svgs/Verified';
import VideoCamera from '../Svgs/VideoCamera';
const screenWidth = Dimensions.get('screen').width;

const SearchList = ({data, token}) => {
  const navigation = useNavigation();
  return (
    <Pressable
      style={styles.listContainer}
      onPress={() =>
        navigation.navigate('UserInfo', {
          name: data?.name,
          userName: data?.username,
          picUrl: data?.pic_url,
          token: token,
        })
      }>
      {!!data?.pic_url ? (
        <Image
          source={{uri: `https://fumbble.com/static/${data?.pic_url}`}}
          style={styles.searchImg}
        />
      ) : (
        <Image
          source={require('../../assets/images/profileImg1.png')}
          style={styles.searchImg}
        />
      )}
      <View>
        <View style={{flexDirection: 'row', marginBottom: 5}}>
          <Text style={styles.searchItem}>{data?.username}</Text>
          <View
            style={{
              flexDirection: 'row',
              width: 30,
              justifyContent: 'space-between',
            }}>
            <Verified />
            {data?.is_creator && <VideoCamera />}
          </View>
        </View>
        <Text style={[styles.searchItem, {marginBottom: 5}]}>{data?.name}</Text>
      </View>
    </Pressable>
  );
};
const SearchUser = () => {
  const navigation = useNavigation();
  const [showRoom, setShowRoom] = useState(false);
  const [searchData, setSearchData] = useState([]);
  const [token, setToken] = useState('');
  const [voiceSearch, setVoiceSearch] = useState('');
  const router = useRoute();

  useEffect(() => {
    AsyncStorage.getItem('token').then(token => setToken(token));
  }, []);

  const fetchSearchData = async searchItem => {
    // console.log('sr it', searchItem);
    if (searchItem.length >= 3) {
      const response = await fetch(
        CONFIG.SERVER_URL + `search/users/0?q=${searchItem}`,
        {
          method: 'GET',
          headers: {
            Authorization: token,
          },
        },
      );
      console.log('user', response);
      if (response.ok) {
        const json = await response.json();
        console.log('user json', json);
        setSearchData(json.results);
      }
    }
  };

  const delayFetchData = debounce(value => fetchSearchData(value), 500);

  const handleToggleBtn = nextRoute => {
    setShowRoom(!showRoom);
    navigation.replace(nextRoute);
  };

  return (
    <View style={styles.container}>
      <SearchBar value={voiceSearch} handleChange={delayFetchData} />
      <View style={{marginTop: 28}}>
        <FlatList
          data={searchData}
          renderItem={({item}) => <SearchList data={item} token={token} />}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <FloatingButtonBar>
        <View style={styles.tabbarContainer}>
          <View style={styles.btnRow}>
            <Button
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                backgroundColor:
                  router.name !== 'SearchUser' ? '#5855D6' : '#000000',
                width: router.name !== 'SearchUser' ? '45%' : '55%',
                padding: 4,
                borderTopRightRadius: router.name !== 'SearchUser' ? 19 : 0,
                borderBottomRightRadius: router.name !== 'SearchUser' ? 19 : 0,
                zIndex: router.name !== 'SearchUser' ? 2 : 1,
              }}
              // eslint-disable-next-line react-native/no-inline-styles
              onPress={() => handleToggleBtn('SearchRoom')}>
              <Logo color="white" />
            </Button>
            <Button
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                backgroundColor:
                  router.name !== 'SearchUser' ? '#000000' : '#5855D6',
                width: router.name !== 'SearchUser' ? '55%' : '45%',
                padding: 4,
                marginLeft: -10,
                borderTopLeftRadius: router.name !== 'SearchUser' ? 0 : 19,
                borderBottomLeftRadius: router.name !== 'SearchUser' ? 0 : 19,
                zIndex: router.name !== 'SearchUser' ? 1 : 2,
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

export default SearchUser;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    marginTop: 70,
    alignItems: 'center',
    flex: 1,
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
    fontFamily: 'WorkSans-Regular',
    fontSize: 12,
    marginLeft: 12,
    marginRight: 4,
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
