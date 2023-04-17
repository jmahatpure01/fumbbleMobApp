import {Dimensions, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
const {screenWidth, screenHeight} = Dimensions.get('screen');

const Overlay = ({children}) => {
  const [showOverlay, setShowOverlay] = useState(true);
  return <>{showOverlay && <View style={styles.overlay}>{children}</View>}</>;
};

export default Overlay;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    width: screenWidth,
    height: screenHeight,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
