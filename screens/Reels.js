import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import ReelPlayer from '../components/ReelPlayer/ReelPlayer';
import CONFIG from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import defaultStyles from '../styles/default.style';
import Video from 'react-native-video';
import {
  GlobalDispatchContext,
  GlobalStateContext,
  UpdateFloatingButtonBarProps,
} from '../context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import Television from '../components/Svgs/Television';
import Comment from '../components/Svgs/Comment';
import Share from '../components/Svgs/Share';
import Like from '../components/Svgs/Like';
import ArrowDown from '../components/Svgs/ArrowDown';
// import DynamicButtons from '../components/BottomTab/components/DynamicButtons';
import {HandGestureDetection} from '../components/HandGestureDetection';

const Reels = () => {
  const navigation = useNavigation();
  const [currentPlaying, setCurrentPlaying] = useState(0);
  const [loading, setLoading] = useState(false);
  const [reelsData, setReelsData] = useState([]);
  const [profileImgLink, setProfileImgLink] = useState(null);
  const [showFloatingBarOptions, setShowFloatingBarOptions] = useState(true);
  const [isLiked, setIsLiked] = useState(0);
  const updateFloatingButtonBarProps = React.useContext(
    UpdateFloatingButtonBarProps,
  );
  const globalState = React.useContext(GlobalStateContext);
  const globalDispatch = React.useContext(GlobalDispatchContext);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const token = await AsyncStorage.getItem('token');
    const response = await fetch(CONFIG.SERVER_URL + 'videos', {
      method: 'GET',
      headers: {
        Authorization: token,
      },
    });
    console.log('resp', response);
    if (response.ok) {
      const json = await response.json();
      console.log('json', json.data);
      setReelsData(json.data);
      setLoading(false);
      console.log('reels data', reelsData);
    } else {
      console.log(response);
    }
  };

  const setFloatingBar = React.useCallback(
    (shouldFetchData = true) => {
      updateFloatingButtonBarProps({
        type: 'change',
        payload: {
          children: (
            <View style={styles.floatingbarContainer}>
              {/* {!showFloatingBarOptions && (
              <> */}
              <Pressable>
                <Image
                  source={require('../assets/images/profileImg2.png')}
                  style={styles.profileImg}
                />
              </Pressable>
              {/* <View style={{width: 20, height: 20}}>
                  <DynamicButtons
                    singlePressHandler={setIsLiked(1)}
                    doublePressHandler={setIsLiked(0)}
                    pressAndHoldHandler={setShowFloatingBarOptions(false)}>
                    <Like color={'black'} height={18} width={18} />
                    </DynamicButtons>
                  </View> */}
              <Pressable>
                <Like color={'black'} height={18} width={18} />
              </Pressable>
              <Pressable>
                <Share color={'black'} height={18} width={18} />
              </Pressable>
              <Pressable>
                <Comment color={'black'} height={18} width={18} />
              </Pressable>
              <Pressable onPress={() => navigation.navigate('SaveReels')}>
                <ArrowDown color={'black'} height={18} width={18} />
              </Pressable>
              <Pressable
                onPress={() => {
                  globalDispatch({
                    tvMode: !Boolean(globalState?.tvMode),
                  });
                  setTimeout(() => {
                    globalDispatch({
                      tvMode: !Boolean(globalState?.tvMode),
                    });
                  }, 1);
                  setTimeout(() => {
                    globalDispatch({
                      tvMode: !Boolean(globalState?.tvMode),
                    });
                    setFloatingBar(false);
                  }, 1);
                }}
                style={{
                  backgroundColor: globalState?.tvMode ? '#5855D6' : 'white',
                  padding: 5,
                  borderRadius: 45,
                }}>
                <Television
                  color={globalState?.tvMode ? 'white' : 'black'}
                  height={18}
                  width={18}
                />
              </Pressable>
              {/* </>
            )} */}
            </View>
          ),
        },
      });

      // why fetched data here??
      if (shouldFetchData) {
        fetchData();
      }

      const swipeStart = navigation.addListener('swipeStart', () => {
        globalState?.changeSlide(1);
      });
      const swipeStop = navigation.addListener('swipeEnd', () => {
        globalState?.changeSlide(0);
      });
      const blur = navigation.addListener('blur', () => {
        swipeStart();
        swipeStop();
      });

      return blur;
    },
    [globalState?.changeSlide, navigation, updateFloatingButtonBarProps],
  );

  useFocusEffect(setFloatingBar);

  // if (loading) {
  //   return (
  //     <View style={defaultStyles.loaderContainer}>
  //       <ActivityIndicator color={'white'} />
  //     </View>
  //   );
  // }

  return (
    <View style={{height: Dimensions.get('window').height}}>
      <FlatList
        data={reelsData}
        renderItem={({item, index}) => (
          <ReelPlayer
            data={item}
            id={index}
            currentPlaying={currentPlaying}
            loading={loading}
            loadHandler={setLoading}
            // getProfileImgLink={setProfileImgLink}
          />
        )}
        pagingEnabled={true}
        showsVerticalScrollIndicator={false}
        decelerationRate={'fast'}
        onScroll={e =>
          setCurrentPlaying(
            e.nativeEvent.contentOffset.y.toFixed(0) /
              Dimensions.get('window').height,
          )
        }
        style={{height: '100%'}}
      />

      <HandGestureDetection
        nextReel={() => setCurrentPlaying(Number(currentPlaying) + 1)}
        prevReel={() => setCurrentPlaying(Number(currentPlaying) - 1)}
        tvMode={globalState?.tvMode}
      />
    </View>
  );
};

export default Reels;

const styles = StyleSheet.create({
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },

  floatingbarContainer: {
    // borderWidth:1,
    // borderColor: 'red',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileImg: {
    width: 27,
    height: 27,
    borderRadius: 13,
  },
});
