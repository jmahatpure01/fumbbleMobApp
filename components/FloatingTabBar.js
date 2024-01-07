import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import Unlimited from './Svgs/Unlimited';
import Profile from './Svgs/Profile';
import Logo from './Svgs/Logo';
import {FloatingButtonBarProps, GlobalDispatchContext} from '../context';

const {width} = Dimensions.get('window');

const FloatingTabBar = ({state, descriptors, navigation, children}) => {
  const propsContext = React.useContext(FloatingButtonBarProps);
  const globalDispatch = React.useContext(GlobalDispatchContext);
  const scrollViewRef = React.useRef();
  const slideShowing = React.useRef(0);

  const changeSlide = React.useCallback(
    (value = slideShowing.current) => {
      // console.log('oldValue', value, slideShowing.current);
      if (value === 0) {
        slideShowing.current = 1;
        // console.log('scroll to right', scrollViewRef.current);
        scrollViewRef.current?.scrollTo({x: width * 0.8, y: 0, animated: true});
      } else {
        slideShowing.current = 0;
        // console.log('scroll to left', scrollViewRef.current);
        scrollViewRef.current?.scrollTo({
          x: -(width * 0.8),
          y: 0,
          animated: true,
        });
      }
    },
    [scrollViewRef, slideShowing],
  );

  React.useEffect(() => {
    globalDispatch({changeSlide});
  }, []);

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.tabBar}
      horizontal
      pagingEnabled
      onScrollEndDrag={() => {
        slideShowing.current = slideShowing.current === 0 ? 1 : 0;
      }}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        flexDirection: 'row',
        overflow: 'hidden',
      }}>
      <View style={styles.tabBarSlide}>
        {state.routes.map((route, index) => {
          const label = route.name;

          let Icon = Logo;
          switch (route.name) {
            case 'Reels':
              Icon = Unlimited;
              break;
            case 'Rooms':
              Icon = Logo;
              break;
            case 'Profile':
              Icon = Profile;
              break;
            default:
              break;
          }
          const isFocused = state.index === index;

          const getIcon = () => <Icon color={isFocused ? 'white' : 'black'} />;

          const onPress = () => {
            const event =
              navigation.emit &&
              navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

            if (!isFocused && !event?.defaultPrevented) {
              // The `merge: true` option makes sure that the params inside the tab screen are preserved
              navigation.navigate({name: route.name, merge: true});
            }
            changeSlide();
          };

          const onLongPress = () => {
            navigation.emit &&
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
              onPress={onPress}
              onLongPress={onLongPress}
              style={[styles.tabBtn, isFocused ? styles.activeBtn : null]}>
              {getIcon()}
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.tabBarSlide}>
        {children || propsContext.children}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#fff',
    width: width * 0.8,
    marginLeft: width * 0.1,
    marginRight: width * 0.1,
    height: 48,
    borderRadius: 50,
    position: 'absolute',
    bottom: 36,
    paddingVertical: 10,
    zIndex: 1,
  },
  tabBarSlide: {
    flexDirection: 'row',
    width: width * 0.8,
    height: '100%',
    paddingHorizontal: 12,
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
