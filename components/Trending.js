import {StyleSheet, Text, ScrollView, View} from 'react-native';
import React, {useState, useEffect} from 'react';
import BigCarousel from './carousels/BigCarousel';
import ListCarousel from './carousels/ListCarousel';
import Carousel from './carousels/Carousel';
import CONFIG from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Trending = () => {
  const [carouselData, setCarouselData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const token = await AsyncStorage.getItem('token');
      const response = await fetch(CONFIG.SERVER_URL + 'room-list', {
        method: 'GET',
        headers: {
          Authorization: token,
        },
      });
      console.log(response);
      // .then(res => res.json())
      // .then(data => setCarouselData(data))
      // .catch(err => console.log(err));
      if (response.ok) {
        const json = await response.json();
        setCarouselData(json);
        console.log(json);
      } else {
        console.log(response);
      }
    }
    fetchData();
    console.log(carouselData);
  }, []);

  return (
    <ScrollView>
      <View style={styles.trending}>
        <Text style={[styles.headerText, {marginBottom: 40}]}>Trending</Text>
        {/* <BigCarousel /> */}
        <Carousel data={carouselData?.trending} />
      </View>
      <View style={styles.caroueslList}>
        <Text style={styles.headerText}>Your roomies are live</Text>
        <ListCarousel data={carouselData?.upcoming} />
      </View>
      <View style={styles.caroueslList}>
        <Text style={styles.headerText}>Upcoming live</Text>
        <ListCarousel />
      </View>
      <View style={styles.caroueslList}>
        <Text style={styles.headerText}>Something Else</Text>
        <ListCarousel />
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
