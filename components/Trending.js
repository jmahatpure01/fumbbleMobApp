import {StyleSheet, Text, ScrollView, View} from 'react-native';
import React from 'react';
import BigCarousel from './carousels/BigCarousel';
import ListCarousel from './carousels/ListCarousel';

const Trending = () => {
  return (
    <ScrollView>
      <View style={styles.trending}>
        <Text style={[styles.headerText, {marginBottom: 40}]}>Trending</Text>
        <BigCarousel />
      </View>
      <View style={styles.caroueslList}>
        <Text style={styles.headerText}>Your roomies are live</Text>
        <ListCarousel />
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
