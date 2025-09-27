import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RoomInfoTab from '../components/RoomDetails/RoomInfoTab';
import CONFIG from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FloatingButtonBar from '../components/FloatingButtonBar';
import RectangularButtons from '../components/BottomTab/components/RectangularButtons';
import FloatingTabBar from '../components/FloatingTabBar';
import {useNavigation} from '@react-navigation/native';
import {useFocusEffect} from '@react-navigation/native';
import {GlobalStateContext, UpdateFloatingButtonBarProps} from '../context';
import VideoCamera from '../components/Svgs/VideoCamera';
// import DynamicButton from '../components/BottomTab/components/DynamicButtons';
// import ClickButton from '../components/BottomTab/components/DynamicButtons';
import {UpdateFloatingButtonBarProps, DispatchContext} from '../context';
import Chat from '../components/Svgs/Chat';

const {screenWidth, screenHeight} = Dimensions.get('screen');

const RoomInfo = () => {
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const [username, setUsername] = useState('');
  const [authToken, setAuthToken] = useState('');
  const [checkValue, setCheckValue] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const updateFloatingButtonBarProps = React.useContext(
    UpdateFloatingButtonBarProps,
  );
  const globalState = React.useContext(GlobalStateContext);

  const fetchUserData = async () => {
    const token = await AsyncStorage.getItem('token');
    // setAuthToken(token);
    const userName = await AsyncStorage.getItem('username');
    console.log('username', userName);
    if (token && userName) {
      const response = await fetch(CONFIG.SERVER_URL + `getUser/${userName}`, {
        method: 'GET',
        headers: {
          Authorization: token,
        },
      });
      console.log('resp', response);
      if (response.ok) {
        const json = await response.json();
        console.log('room data', json);
        setData(json.user);
      } else {
        console.log(response);
      }
    } else {
      // navigation.goBack();
      // if (checkValue > 3) return;
      // setCheckValue(checkValue + 1);
      // console.log();
      // console.log('cv', checkValue);
    }
    setUsername(userName);
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      updateFloatingButtonBarProps({
        type: 'change',
        payload: {
          children: (
            <View style={styles.floatingbarContainer}>
              <RectangularButtons
                btnTitle="Edit Profile"
                customStyles="regular"
                btnBackground="activeWhite"
                pressHandler={() => navigation.navigate('UserProfile')}
              />
              <RectangularButtons
                btnTitle="More"
                customStyles="regular"
                btnBackground="active"
                pressHandler={() => navigation.navigate('Settings')}
              />
            </View>
          ),
        },
      });
      fetchUserData();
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
    }, [globalState?.changeSlide, navigation, updateFloatingButtonBarProps]),
  );

  // useEffect(() => {
  //   const fetchLoadMoreData = async () => {
  //     const response = await fetch(
  //       CONFIG.SERVER_URL + `load-more-rooms/user/${currentPage}`,
  //       {
  //         method: 'GET',
  //         headers: {
  //           Authorization: authToken,
  //         },
  //       },
  //     );
  //     // console.log('load more',response);
  //     if (response.ok) {
  //       const json = await response.json();
  //       setData([...data, json.rooms]);
  //     } else {
  //       console.log(response);
  //     }
  //   };

  //   if (currentPage > 0) {
  //     fetchLoadMoreData();
  //   }
  // }, [currentPage]);

  // useEffect(()=>{
  //   AsyncStorage.getAllKeys().then((keys)=> AsyncStorage.multiGet(keys).then((data) => console.log('async data',data)));
  // },[])
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{width: 24, right: 20, position: 'absolute', top: 16}}
        onPress={() => navigation.navigate('Chat')}>
        <Chat style={{width: 24, height: 24}} />
      </TouchableOpacity>
      <View style={styles.profile}>
        <View style={styles.profileImgContainer}>
          {data?.pic_url ? (
            <Image
              source={{uri: `https://fumbble.com/static/${data?.pic_url}`}}
              style={styles.profileImg}
            />
          ) : (
            <Image
              source={require('../assets/images/profileImg2.png')}
              style={styles.profileImg}
            />
          )}
          <Text style={styles.userName}>@{username}</Text>
          {/* <ClickButton /> */}
        </View>
      </View>
      <View style={styles.tabs}>
        <RoomInfoTab
          data={data}
          loadNextPage={currentPage => setCurrentPage(currentPage + 10)}
        />
      </View>
      <Pressable
        onPress={() => navigation.navigate('RecordVideo')}
        style={{
          position: 'absolute',
          top: 25,
          right: 15,
          width: 50,
          height: 30,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 20,
          backgroundColor: '#EEEEEE',
        }}>
        <VideoCamera />
      </Pressable>
    </View>
  );
};

export default RoomInfo;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    height: screenHeight,
    backgroundColor: '#000000',
  },
  profile: {
    width: '100%',
    height: '40%',
    // borderBottomColor: "red",
    // borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImgContainer: {
    width: 120,
    height: 120,
    borderWidth: 1,
    borderColor: '#333333',
    padding: 6,
    borderRadius: 20,
  },
  profileImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  userName: {
    width: 120,
    color: '#FFFFFF',
    marginTop: 20,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: 'Urbanist-Medium',
  },
  tabs: {
    height: '60%',
    paddingBottom: 20,
  },
  floatingbarContainer: {
    // borderWidth:1,
    // borderColor:'red',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
