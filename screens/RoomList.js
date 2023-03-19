import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {Component} from 'react';
import {FlatList, View} from 'react-native';
import RoomCard from '../components/RoomCard';
import CONFIG from '../config';
import defaultStyles from '../styles/default.style';

export default class RoomList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rooms: [],
    };
  }

  async componentDidMount() {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        const response = await fetch(CONFIG.SERVER_URL + 'room-list', {
          method: 'GET',
          headers: {
            Authorization: token,
          },
        });
        if (response.ok) {
          const json = await response.json();
          this.setState({rooms: json.rooms});
        } else {
          console.log(response);
        }
      }
    } catch (err) {
      console.log(err);
    }
  }

  render() {
    return (
      <View style={defaultStyles.flexContainer}>
        <FlatList
          data={this.state.rooms}
          horizontal={true}
          renderItem={({item}) => (
            <RoomCard title={item.topic} id={item.slug} details={item} />
          )}
          keyExtractor={item => item.slug}
          ItemSeparatorComponent={<View style={defaultStyles.listSeperator} />}
        />
      </View>
    );
  }
}
