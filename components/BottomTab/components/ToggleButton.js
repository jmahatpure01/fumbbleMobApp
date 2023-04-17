import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';

const ToggleButton = ({toggleButtonData, customSize}) => {
  const [activeKey, setActiveKey] = useState(0);
  const sampleToggleData = [
    {
      id: 0,
      btnTitle: 'View',
    },
    {
      id: 1,
      btnTitle: 'Interact',
    },
    // {
    //   id: 0,
    //   iconSrc: require('../../../assets/logo.png'),
    // },
    // {
    //   id: 1,
    //   iconSrc: require('../../../assets/profile.png'),
    // },
  ];

  //   useEffect(() => {
  //     console.log(activeKey);
  //   }, [activeKey]);

  return (
    <View style={styles.container}>
      {sampleToggleData.map(items => {
        return (
          <TouchableOpacity
            key={items.id}
            onPress={() => setActiveKey(items.id)}
            style={[
              styles.toggleElement,
              items.id === activeKey && styles.activeElement,
            ]}>
            {items.btnTitle && (
              <Text
                style={[
                  styles.btnText,
                  items.id === activeKey && {color: '#FFFFFF'},
                ]}>
                {items.btnTitle}
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default ToggleButton;

const styles = StyleSheet.create({
  container: {
    width: 217,
    height: 27,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontFamily: 'Urbanist-Medium',
    // fontSize: 12,
  },
  toggleElement: {
    width: '50%',
    height: 27,
    borderRadius: 19,
    // backgroundColor: '#000000',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeElement: {
    backgroundColor: '#5855D6',
  },
});
