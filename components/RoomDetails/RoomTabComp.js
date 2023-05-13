import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import FloatingButtonBar from '../FloatingButtonBar';
import RectangularButtons from '../BottomTab/components/RectangularButtons';

const {screenWidth, screenHeight} = Dimensions.get('screen');

const TabItems = ({itemData}) => {
  return (
    <View style={styles.imgContainer}>
      <TouchableOpacity style={styles.iconContainer}>
        {/* <View style={styles.iconView}> */}
        <Image
          source={require('../../assets/cross_black.png')}
          style={{
            width: 12,
            height: 12,
            resizeMode: 'contain',
          }}
        />
        {/* </View> */}
      </TouchableOpacity>
      <Image source={itemData?.source} style={styles.singleImg} />
    </View>
  );
};

const RoomTabComp = ({tabCompData}) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={tabCompData}
        showsVerticalScrollIndicator={false}
        horizontal={false}
        renderItem={({item}) => (
          <View
            style={[
              (item.id === 1 || item.id === 2 || item.id === 3) && {
                marginTop: 27,
              },
              item.id === tabCompData.length && {marginBottom: 30},
            ]}>
            <TabItems itemData={item} />
          </View>
        )}
        numColumns={3}
      />
      {/* <FloatingButtonBar>
        <View style={styles.floatingbarContainer}>
        <RectangularButtons btnTitle='Edit Profile' customStyles='regular' btnBackground='activeWhite'/>
        <RectangularButtons btnTitle='More' customStyles='regular' btnBackground='active'/>
        </View>
      </FloatingButtonBar> */}
    </View>
  );
};

export default RoomTabComp;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    // height: screenHeight,
    flex:1,
    alignItems: 'center',
    // marginBottom: 40,
    // flexWrap: "wrap",
    // justifyContent: "space-evenly",
  },
  imgContainer: {
    width: 95,
    height: 95,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    padding: 4,
    borderRadius: 20,
    marginVertical: 15,
    marginHorizontal: 12,
  },
  singleImg: {
    width: 83,
    // width: 95,
    height: 83,
    resizeMode: 'contain',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 26,
    height: 26,
    position: 'absolute',
    left: 75,
    top: -10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#000000',
    backgroundColor: '#FFFFFF',
    zIndex: 2,
  },
  // iconView: {
  //   width: '100%',
  //   height: '100%',
  //   borderWidth: 2,
  //   borderColor: '#000000',
  //   borderRadius: 13,
  //   backgroundColor: '#FFFFFF',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  floatingbarContainer:{
    width:'100%',
    flexDirection:'row',
    justifyContent:'space-between'
  }
});
