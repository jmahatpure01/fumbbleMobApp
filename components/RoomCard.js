import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import defaultStyles from '../styles/default.style';

const RoomCard = props => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={defaultStyles.roomCard}
      onPress={() =>
        navigation.navigate('Room', {
          id: props.id,
          details: props.details,
          role: props.role,
        })
      }>
      <Text>{props.title}</Text>
    </TouchableOpacity>
  );
};

export default RoomCard;
