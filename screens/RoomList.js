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
  componentDidMount() {
    // this.intervalId = setInterval(() => {
    //   Loudness.start('test');
    //   Loudness.getLoudness(loudness => {
    //     console.log('loudness', loudness);
    //   });
    //   Loudness.stop();
    // }, 100);
  }

  componentWillUnmount() {
    // clearInterval(this.intervalId);
  }

  render() {
    return (
      <View style={defaultStyles.flexContainer}>
        <FlatList
          data={this.state.rooms}
          renderItem={({item}) => <RoomCard title={item.title} id={item.id} />}
          keyExtractor={item => item.id}
        />
      </View>
    );
  }
}
