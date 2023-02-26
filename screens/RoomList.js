import React, {Component} from 'react';
import {FlatList, View} from 'react-native';
import RoomCard from '../components/RoomCard';
import defaultStyles from '../styles/default.style';

export default class RoomList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rooms: [
        {
          title: 'Room One',
          id: 'room-one',
        },
      ],
    };
  }

  render() {
    return (
      <View style={defaultStyles.flexContainer}>
        <FlatList
          data={this.state.rooms}
          renderItem={({item}) => (
            <RoomCard title={item.title} id={item.title} />
          )}
          keyExtractor={item => item.id}
        />
      </View>
    );
  }
}
