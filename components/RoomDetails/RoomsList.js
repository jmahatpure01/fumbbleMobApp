import {Dimensions, FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import FlippingCard from '../Cards/FlippingCard';
import FlipCard from '../Cards/FlipCard';
const {screenWidth, screenHeight} = Dimensions.get('screen');

const RoomsList = ({tabCompData}) => {
  return (
    <View
      style={[
        styles.container,
        tabCompData?.length === 1 && {alignItems: 'flex-start'},
      ]}>
      <FlatList
        data={tabCompData}
        numColumns={2}
        renderItem={({item}) => (
          <View
            style={[
              // (item.id === 1 || item.id === 2) && {marginTop: 40},
              {marginHorizontal: 30, marginTop: 20},
              // item.id === tabCompData.length && {marginBottom: 50},
            ]}>
            <FlipCard data={item} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{height: 20}} />}
      />
    </View>
  );
};

export default RoomsList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: screenWidth,
    height: screenHeight,
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: 10,
    // marginBottom: 40,
    // paddingBottom: 50,
  },
});
