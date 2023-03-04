import React from 'react';
import {StyleSheet, View, TouchableOpacity, Text} from 'react-native';

const FloatingTabBar = ({state, descriptors, navigation}) => {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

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
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabBtn}>
            <Text
              style={isFocused ? styles.focusedText : styles.nonFocusedText}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#000',
    width: '80%',
    marginLeft: '10%',
    marginRight: '10%',
    height: 48,
    borderRadius: 50,
    bottom: 36,
    paddingHorizontal: 12,
    paddingVertical: 10,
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
  },
});

export default FloatingTabBar;
