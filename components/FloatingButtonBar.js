import React from 'react';
import {View, StyleSheet} from 'react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';

const FloatingButtonBar = props => {
  return (
    // <Swipeable>
    <View style={styles.floatingContainer}>{props.children}</View>
    // </Swipeable>
  );
};

const styles = StyleSheet.create({
  floatingContainer: {
    position: 'absolute',
    backgroundColor: '#000',
    width: '80%',
    marginLeft: '10%',
    marginRight: '10%',
    height: 48,
    borderRadius: 50,
    bottom: 36,
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
});

export default FloatingButtonBar;
