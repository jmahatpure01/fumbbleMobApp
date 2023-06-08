import {
  StyleSheet,
  Text,
  ScrollView,
  View,
  TouchableOpacity,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import BigCarousel from './carousels/BigCarousel';
import ListCarousel from './carousels/ListCarousel';
import Carousel from './carousels/Carousel';
import CONFIG from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NewCarousel from './carousels/NewCarousel';

const Trending = ({carouselData, checkFunc, checkChange, role}) => {
  // const [carouselData, setCarouselData] = useState([]);
  // const [checkChange, setCheckChange] = useState(false);

  useEffect(() => {
    // console.log('cc', checkChange);
    // checkFunc;
    console.log('cdata', carouselData);
  }, [checkChange]);

  // useEffect(() => {
  //   async function fetchData() {
  //     const token = await AsyncStorage.getItem('token');
  //     const response = await fetch(CONFIG.SERVER_URL + 'room-list', {
  //       method: 'GET',
  //       headers: {
  //         Authorization: token,
  //       },
  //     });
  //     console.log(response);
  //     if (response.ok) {
  //       const json = await response.json();
  //       setCarouselData(json);
  //       console.log(json);
  //     } else {
  //       console.log(response);
  //     }
  //   }
  //   fetchData();
  //   console.log(carouselData);
  // }, [checkChange]);

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.trending}>
        <Text style={[styles.headerText, {marginBottom: 40}]}>Trending</Text>
        {/* <BigCarousel /> */}
        {/* <Carousel data={carouselData?.trending} role={role} /> */}
        <NewCarousel data={carouselData?.trending} role={role} />
      </View>
      <View style={styles.caroueslList}>
        <Text style={styles.headerText}>Your roomies are live</Text>
        <ListCarousel
          data={carouselData?.following}
          // checkFunc={checkChange => setCheckChange(!checkChange)}
          checkFunc={checkFunc}
        />
      </View>
      <View style={styles.caroueslList}>
        <Text style={styles.headerText}>Upcoming live</Text>
        <ListCarousel
          data={carouselData?.upcoming}
          // checkFunc={checkChange => setCheckChange(!checkChange)}
          checkFunc={checkFunc}
        />
      </View>
    </ScrollView>
  );
};

export default Trending;

const styles = StyleSheet.create({
  headerText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: 'Urbanist-Medium',
    paddingHorizontal: 35,
    marginBottom: 25,
  },
  trending: {
    marginTop: 80,
    marginBottom: 44,
  },
  caroueslList: {
    marginBottom: 60,
  },
});
