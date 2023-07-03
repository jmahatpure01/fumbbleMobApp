import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import FlippingCard from '../Cards/FlippingCard';
import FlipCard from '../Cards/FlipCard';
import NewFlipCard from '../Cards/NewFlipCard';
const {screenWidth, screenHeight} = Dimensions.get('screen');

const RoomsList = ({tabCompData, loadNextPage, isRoomSubscribed}) => {
  const [activeCard, setActiveCard] = useState(null);
  const handleCardPress = id => {
    setActiveCard(id);
  };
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
              {marginHorizontal: 20, marginTop: 20},
              // item.id === tabCompData.length && {marginBottom: 50},
            ]}>
            {/* <FlipCard data={item} isRoomSubscribed={isRoomSubscribed} /> */}
            <NewFlipCard
              data={item}
              isRoomSubscribed={isRoomSubscribed}
              activeCard={activeCard}
              cardIdHandler={handleCardPress}
            />
          </View>
        )}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{height: 20}} />}
        ListFooterComponent={
          tabCompData?.length > 10 && (
            <View style={{width: '100%', alignItems: 'center', marginTop: 20}}>
              <TouchableOpacity onPress={loadNextPage}>
                <Text style={{color: 'white', fontFamily: 'Urbanist-Medium'}}>
                  Load More
                </Text>
              </TouchableOpacity>
            </View>
          )
        }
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
    marginBottom: 40,
    // paddingBottom: 50,
  },
});
