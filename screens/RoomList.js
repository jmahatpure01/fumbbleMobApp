import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {Component} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import CONFIG from '../config';
import defaultStyles from '../styles/default.style';
import Button from '../components/Button';
import Trending from '../components/Trending';
import RoundButton from '../components/BottomTab/components/RoundButton';
import Search from '../components/Svgs/Search';
import {UpdateFloatingButtonBarProps, DispatchContext} from '../context';

export default class RoomList extends Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <UpdateFloatingButtonBarProps.Consumer>
        {updateFloatingButtonBarProps => (
          <DispatchContext.Consumer>
            {dispatch => (
              <RoomListInner
                updateFloatingButtonBarProps={updateFloatingButtonBarProps}
                dispatch={dispatch}
                {...this.props}
              />
            )}
          </DispatchContext.Consumer>
        )}
      </UpdateFloatingButtonBarProps.Consumer>
    );
  }
}
class RoomListInner extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rooms: [],
      role: 'SUBSCRIBER',
      checkChange: 0,
    };
    this.focusListener = null;
    this.swipeStart = null;
    this.swipeStop = null;
    this.blurListener = null;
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
        // console.log('rlist', response);
        if (response.ok) {
          const json = await response.json();
          console.log('rlist', json);
          this.setState({rooms: json});
        } else {
          console.log(response);
        }
      }
      this.setFloatingBarContext();
      this.focusListener = this.props.navigation.addListener('focus', () => {
        this.setFloatingBarContext();
        this.swipeStart = this.props.navigation.addListener(
          'swipeStart',
          () => {
            this.props.dispatch({type: 'change'});
          },
        );
        this.swipeStop = this.props.navigation.addListener('swipeEnd', () => {
          this.props.dispatch({type: 'change'});
        });
      });
      this.swipeStart = this.props.navigation.addListener('swipeStart', () => {
        this.props.dispatch({type: 'change'});
      });
      this.swipeStop = this.props.navigation.addListener('swipeEnd', () => {
        this.props.dispatch({type: 'change'});
      });
      this.blurListener = this.props.navigation.addListener('blur', () => {
        this.swipeStart && this.swipeStart();
        this.swipeStop && this.swipeStop();
      });
    } catch (err) {
      console.log(err);
    }
  }

  componentWillUnmount() {
    this.focusListener && this.focusListener();
    this.swipeStart && this.swipeStart();
    this.swipeStop && this.swipeStop();
    this.blurListener && this.blurListener();
  }

  setFloatingBarContext() {
    this.props.updateFloatingButtonBarProps({
      type: 'change',
      payload: {
        children: (
          <View style={styles.container}>
            <View style={styles.btnRow}>
              <Button
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  backgroundColor:
                    this.state.role === 'SUBSCRIBER' ? '#5855D6' : '#000000',
                  width: this.state.role === 'SUBSCRIBER' ? '45%' : '55%',
                  borderTopRightRadius:
                    this.state.role === 'SUBSCRIBER' ? 19 : 0,
                  borderBottomRightRadius:
                    this.state.role === 'SUBSCRIBER' ? 19 : 0,
                  zIndex: this.state.role === 'SUBSCRIBER' ? 2 : 1,
                }}
                // eslint-disable-next-line react-native/no-inline-styles
                textStyle={{
                  // color: this.state.role === 'SUBSCRIBER' ? '#FFF' : '#000',
                  color: '#FFFFFF',
                }}
                text="View"
                onPress={() => this.switchConnection()}
              />
              <Button
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  backgroundColor:
                    this.state.role === 'SUBSCRIBER' ? '#000000' : '#5855D6',
                  width: this.state.role === 'SUBSCRIBER' ? '55%' : '45%',
                  marginLeft: -10,
                  borderTopLeftRadius:
                    this.state.role === 'SUBSCRIBER' ? 0 : 19,
                  borderBottomLeftRadius:
                    this.state.role === 'SUBSCRIBER' ? 0 : 19,
                  zIndex: this.state.role === 'SUBSCRIBER' ? 1 : 2,
                }}
                // eslint-disable-next-line react-native/no-inline-styles
                textStyle={{
                  // color: this.state.role === 'SUBSCRIBER' ? '#000' : '#FFF',
                  color: '#FFFFFF',
                }}
                text="Interact"
                onPress={() => this.switchConnection()}
              />
            </View>
            <RoundButton
              btnBackground="dark"
              handlePress={() => this.props.navigation.navigate('SearchRoom')}>
              <Search style={styles.icon} />
            </RoundButton>
          </View>
        ),
      },
    });
  }

  async componentDidUpdate(prevProps, prevState) {
    if (this.state.checkChange !== prevState.checkChange) {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          const response = await fetch(CONFIG.SERVER_URL + 'room-list', {
            method: 'GET',
            headers: {
              Authorization: token,
            },
          });
          // console.log('rlist', response);
          if (response.ok) {
            const json = await response.json();
            console.log('rlist', json);
            this.setState({rooms: json});
          } else {
            console.log(response);
          }
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

  switchConnection = () => {
    // console.log('role', this.state.role);
    this.setState(
      {
        role: this.state.role === 'PUBLISHER' ? 'SUBSCRIBER' : 'PUBLISHER',
      },
      () => this.setFloatingBarContext(),
    );
    // console.log('state changed', this.state);
  };

  render() {
    return (
      <View style={[defaultStyles.flexContainer, {zIndex: 1}]}>
        {/* <Text>Trending</Text>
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
        /> */}
        <Trending
          carouselData={this.state.rooms}
          checkFunc={() =>
            this.setState(prevState => ({
              checkChange: prevState.checkChange + 1,
            }))
          }
          checkChange={this.state.checkChange}
          role={this.state.role}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btnRow: {
    flexDirection: 'row',
    width: '85%',
    height: '100%',
  },
  icon: {
    width: 14,
    height: 14,
  },
});
