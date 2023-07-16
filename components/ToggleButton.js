import React, {useEffect, useState} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  Pressable,
} from 'react-native';

const ToggleButton = ({handlePress, currentValue}) => {
  const [isActive, setIsActive] = useState(false);
  const translateXValue = useState(new Animated.Value(0))[0];

  const handleToggle = () => {
    handlePress(currentValue);
    setIsActive(!isActive);
    const toValue = isActive ? 0 : 13;

    Animated.timing(translateXValue, {
      toValue,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const activeStateStyle = {
    backgroundColor: '#5855D6',
    transform: [{translateX: translateXValue}],
  };

  return (
    <View
      style={{
        width: '85%',
        height: '100%',
        borderRadius: 19,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#000000',
      }}>
      {isActive && (
        <Pressable
          onPress={handleToggle}
          style={{
            width: '40%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text style={styles.stateText}>View</Text>
        </Pressable>
      )}
      <TouchableOpacity
        onPress={handleToggle}
        activeOpacity={0.8}
        style={[
          styles.container,
          activeStateStyle,
          {justifyContent: 'center', alignItems: 'center'},
        ]}>
        <Text style={styles.stateText}>{isActive ? 'Interact' : 'View'}</Text>
      </TouchableOpacity>
      {!isActive && (
        <Pressable
          onPress={handleToggle}
          style={{
            width: '45%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text style={styles.stateText}>Interact</Text>
        </Pressable>
      )}
    </View>
  );
};

export default ToggleButton;

const styles = StyleSheet.create({
  container: {
    width: '55%',
    height: '100%',
    borderRadius: 20,
  },
  stateText: {
    color: '#fff',
    fontSize: 11,
    fontFamily: 'WorkSans-Regular',
    textAlign: 'center',
  },
});
