import {
  StyleSheet,
  Text,
  View,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import React, {useEffect, useLayoutEffect, useState} from 'react';
import CONFIG from '../../config';
import {FlatList} from 'react-native-gesture-handler';
import FloatingButtonBar from '../FloatingButtonBar';
import Verified from '../Svgs/Verified';
import NewFlipCard from '../Cards/NewFlipCard';
const {screenHeight, screenWidth} = Dimensions.get('screen');

const UserInfo = ({route}) => {
  const [data, setData] = useState([]);
  const {name, userName, picUrl, token} = route?.params;
  const [activeCard, setActiveCard] = useState(null);

  const handleCardPress = id => {
    setActiveCard(id);
  };

  useEffect(() => {
    const fetchUserInfo = async () => {
      const response = await fetch(CONFIG.SERVER_URL + `getUser/${userName}`, {
        method: 'GET',
        headers: {
          Authorization: token,
        },
      });
      if (response.ok) {
        const json = await response.json();
        console.log('jssd', json.user.rooms);
        setData(json?.user?.rooms);
      } else {
        console.log(response.status);
      }
    };
    fetchUserInfo();
    console.log('search res', data);
  }, []);
  return (
    <View style={{height: screenHeight}}>
      <View style={styles.profile}>
        <View style={styles.profileImgContainer}>
          {!!picUrl ? (
            <Image
              source={{uri: `https://fumbble.com/static/${picUrl}`}}
              style={styles.profileImg}
            />
          ) : (
            <Image
              source={require('../../assets/images/profileImg2.png')}
              style={styles.profileImg}
            />
          )}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 20,
            }}>
            <Text style={styles.userName}>@{userName}</Text>
            <Verified />
          </View>
        </View>
      </View>
      <View style={styles.content}>
        <FlatList
          data={data}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={{width: '100%', alignItems: 'center'}}>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: 'Urbanist-Medium',
                  color: '#FFFFFF',
                  marginTop: 20,
                  marginBottom: 30,
                }}>
                Rooms
              </Text>
            </View>
          }
          renderItem={({item}) => {
            return (
              <View style={styles.cardContainer}>
                <NewFlipCard
                  data={item}
                  isRoomSubscribed={true}
                  activeCard={activeCard}
                  cardIdHandler={handleCardPress}
                />
              </View>
            );
          }}
        />
      </View>
      {/* <FloatingButtonBar></FloatingButtonBar> */}
    </View>
  );
};

export default UserInfo;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    minHeight: screenHeight,
  },
  profile: {
    width: '100%',
    height: '40%',
    // height: 240,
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
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Urbanist-Medium',
    marginRight: 4,
  },
  content: {
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    height: '60%',
    paddingBottom: 40,
  },
  cardContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
});
