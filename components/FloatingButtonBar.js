import React from 'react';
import {View, StyleSheet} from 'react-native';
import FloatingTabBar from './FloatingTabBar';
import {useNavigation} from '@react-navigation/native';

const FloatingButtonBar = props => {
  const navigation = useNavigation();

  return (
    <FloatingTabBar
      navigation={{
        navigate: navProps =>
          navigation.navigate('Home', {screen: navProps.name}),
      }}
      state={{
        routes: [{name: 'Reels'}, {name: 'Rooms'}, {name: 'Profile'}],
        index: -1,
      }}
      children={props.children}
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
