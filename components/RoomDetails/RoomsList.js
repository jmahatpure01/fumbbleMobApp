import {Dimensions, FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import FlippingCard from '../Cards/FlippingCard';
const {screenWidth, screenHeight} = Dimensions.get('screen');

const RoomsList = ({tabCompData}) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={tabCompData}
        numColumns={2}
        renderItem={({item}) => (
          <View
            style={[
              (item.id === 1 || item.id === 2) && {marginTop: 40},
              {marginHorizontal: 20},
              item.id === tabCompData.length && {marginBottom: 50},
            ]}>
            <FlippingCard data={item} />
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
