import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {Component} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import RoomCard from '../components/RoomCard';
import CONFIG from '../config';
import defaultStyles from '../styles/default.style';
import FloatingButtonBar from '../components/FloatingButtonBar';
import Button from '../components/Button';

export default class RoomList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rooms: [],
      role: 'SUBSCRIBER',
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
          this.setState({rooms: json.trending});
        } else {
          console.log(response);
        }
      }
    } catch (err) {
      console.log(err);
    }
  }

  switchConnection() {
    this.setState({
      role: this.state.role === 'PUBLISHER' ? 'SUBSCRIBER' : 'PUBLISHER',
    });
  }

  render() {
    return (
      <View style={[defaultStyles.flexContainer, {zIndex: 1}]}>
        <Text>Trending</Text>
        <FlatList
          data={this.state.rooms}
          horizontal={true}
          renderItem={({item}) => (
            <RoomCard
              title={item.topic}
              id={item.slug}
              details={item}
              role={this.state.role}
            />
          )}
          keyExtractor={item => item.slug}
          ItemSeparatorComponent={<View style={defaultStyles.listSeperator} />}
        />
        <FloatingButtonBar>
          <View style={styles.btnRow}>
            <Button
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                backgroundColor:
                  this.state.role === 'SUBSCRIBER' ? '#5855D6' : '#fff',
                width: this.state.role === 'SUBSCRIBER' ? '45%' : '55%',
                borderTopRightRadius: this.state.role === 'SUBSCRIBER' ? 19 : 0,
                borderBottomRightRadius:
                  this.state.role === 'SUBSCRIBER' ? 19 : 0,
                zIndex: this.state.role === 'SUBSCRIBER' ? 2 : 1,
              }}
              // eslint-disable-next-line react-native/no-inline-styles
              textStyle={{
                color: this.state.role === 'SUBSCRIBER' ? '#FFF' : '#000',
              }}
              text="View"
              onPress={() => this.switchConnection()}
            />
            <Button
              // eslint-disable-next-line react-native/no-inline-styles
              style={{
                backgroundColor:
                  this.state.role === 'SUBSCRIBER' ? '#fff' : '#5855D6',
                width: this.state.role === 'SUBSCRIBER' ? '55%' : '45%',
                marginLeft: -10,
                borderTopLeftRadius: this.state.role === 'SUBSCRIBER' ? 0 : 19,
                borderBottomLeftRadius:
                  this.state.role === 'SUBSCRIBER' ? 0 : 19,
                zIndex: this.state.role === 'SUBSCRIBER' ? 1 : 2,
              }}
              // eslint-disable-next-line react-native/no-inline-styles
              textStyle={{
                color: this.state.role === 'SUBSCRIBER' ? '#000' : '#FFF',
              }}
              text="Interact"
              onPress={() => this.switchConnection()}
            />
          </View>
          <Button></Button>
        </FloatingButtonBar>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  btnRow: {
    flexDirection: 'row',
    width: '60%',
  },
});
