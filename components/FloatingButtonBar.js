import React from 'react';
import {View, StyleSheet, Text, Dimensions} from 'react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import {
  DispatchContext,
  StateContext,
  FloatingButtonBarProps,
} from '../context';
import Animated, {FadeInRight, FadeOutRight} from 'react-native-reanimated';
import FloatingTabBar from './FloatingTabBar';
import {useNavigation} from '@react-navigation/native';

const FloatingButtonBar = props => {
  const dispatch = React.useContext(DispatchContext);
  const state = React.useContext(StateContext);
  const propsContext = React.useContext(FloatingButtonBarProps);
  const navigation = useNavigation();
  const {width} = Dimensions.get('window');
  const swipeLeft = () => {
    dispatch({type: 'change'});
  };

  return !state ? (
    <Animated.View
      style={[styles.floatingContainer, props.style]}
      entering={FadeInRight}
      exiting={FadeOutRight}>
      <Swipeable
        childrenContainerStyle={{
          display: 'flex',
          flexDirection: 'row',
          height: '100%',
          width: props.swipableWidth,
          justifyContent: 'space-between',
        }}
        renderLeftActions={() => (
          <View style={{backgroundColor: 'transparent', width: 100}}></View>
        )}
        onSwipeableWillOpen={dir => (dir === 'left' ? swipeLeft() : null)}>
        {props.children || propsContext.children}
      </Swipeable>
    </Animated.View>
  ) : (
    <FloatingTabBar
      navigation={{
        navigate: navProps =>
          navigation.navigate('Home', {screen: navProps.name}),
      }}
      state={{
        routes: [{name: 'P2PRooms'}, {name: 'Rooms'}, {name: 'Profile'}],
        index: -1,
      }}
    />
  );
};

const styles = StyleSheet.create({
  floatingContainer: {
    position: 'absolute',
    backgroundColor: '#fff',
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
    zIndex: 10,
  },
});

export default FloatingButtonBar;
