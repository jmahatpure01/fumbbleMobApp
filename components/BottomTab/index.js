import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import RectangularButtons from './components/RectangularButtons';
import RoundButton from './components/RoundButton';
import ToggleButton from './components/ToggleButton';

const BottomTab = () => {
  return (
    <View style={styles.tabBar}>
      {/* <RectangularButtons btnTitle="Report" /> */}
      {/* <RectangularButtons btnTitle="Move on" customStyles="large" /> */}
      <ToggleButton />
      <RoundButton iconSrc={require('../../assets/mic.png')} />
    </View>
  );
};

export default BottomTab;

const styles = StyleSheet.create({
  tabBar: {
    flex: 1,
    flexDirection: 'row',
    maxHeight: 48,
    borderRadius: 50,
    // backgroundColor: '#000000',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '80%',
    marginHorizontal: '10%',
    paddingHorizontal: 12,
  },
});
