import React from 'react';
import {StyleSheet, View, TouchableOpacity, Text} from 'react-native';
import Unlimited from './Svgs/Unlimited';
import Profile from './Svgs/Profile';
import Logo from './Svgs/Logo';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import {DispatchContext} from '../context';
import Animated, {FadeInLeft, FadeOutLeft} from 'react-native-reanimated';

const FloatingTabBar = ({state, descriptors, navigation}) => {
  const dispatch = React.useContext(DispatchContext);
  return (
    <Animated.View
      style={styles.tabBar}
      entering={FadeInLeft}
      exiting={FadeOutLeft}>
      <Swipeable
        childrenContainerStyle={{
          display: 'flex',
          flexDirection: 'row',
          width: '100%',
        }}
        renderRightActions={() => (
          <View style={{backgroundColor: 'transparent', width: 100}}></View>
        )}
        onSwipeableWillOpen={dir =>
          dir === 'right' ? dispatch({type: 'change'}) : null
        }>
        {state.routes.map((route, index) => {
          const {options} = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          let Icon = Logo;
          switch (route.name) {
            case 'P2PRooms':
              Icon = Unlimited;
              break;
            case 'Rooms':
              Icon = Logo;
              break;
            case 'Profile':
              Icon = Profile;
              break;
            default:
              return null;
              break;
          }
          const isFocused = state.index === index;

          const getIcon = () => <Icon color={isFocused ? 'white' : 'black'} />;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              // The `merge: true` option makes sure that the params inside the tab screen are preserved
              navigation.navigate({name: route.name, merge: true});
            }
            dispatch({type: 'change'});
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TouchableOpacity
              key={label}
              accessibilityRole="button"
              accessibilityState={isFocused ? {selected: true} : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[styles.tabBtn, isFocused ? styles.activeBtn : null]}>
              {getIcon()}
            </TouchableOpacity>
          );
        })}
      </Swipeable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#fff',
    width: '80%',
    marginLeft: '10%',
    marginRight: '10%',
    height: 48,
    borderRadius: 50,
    position: 'absolute',
    bottom: 36,
    paddingHorizontal: 12,
    paddingVertical: 10,
    zIndex: 1,
  },
  focusedText: {
    color: '#5855D6',
    textAlign: 'center',
  },
  nonFocusedText: {
    color: '#fff',
    textAlign: 'center',
  },
  tabBtn: {
    flex: 1,
    width: 80,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    paddingVertical: 4,
  },
  activeBtn: {
    backgroundColor: '#5855D6',
  },
});

export default FloatingTabBar;
