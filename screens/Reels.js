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
import {DispatchContext, UpdateFloatingButtonBarProps} from '../context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import Television from '../components/Svgs/Television';
import Comment from '../components/Svgs/Comment';
import Share from '../components/Svgs/Share';
import Like from '../components/Svgs/Like';
import ArrowDown from '../components/Svgs/ArrowDown';
import DynamicButtons from '../components/BottomTab/components/DynamicButtons';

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
  const dispatch = React.useContext(DispatchContext);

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

  useFocusEffect(
    React.useCallback(() => {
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
              <Pressable>
                <Television color={'black'} height={18} width={18} />
              </Pressable>
              {/* </>
              )} */}
            </View>
          ),
        },
      });

      // why fetched data here??
      fetchData();

      const swipeStart = navigation.addListener('swipeStart', () => {
        dispatch({type: 'change'});
      });
      const swipeStop = navigation.addListener('swipeEnd', () => {
        dispatch({type: 'change'});
      });
      const blur = navigation.addListener('blur', () => {
        swipeStart();
        swipeStop();
      });

      return blur;
    }, [dispatch, navigation, updateFloatingButtonBarProps]),
  );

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
