import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {Component} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import CONFIG from '../config';
import defaultStyles from '../styles/default.style';
import Button from '../components/Button';
import Trending from '../components/Trending';
import RoundButton from '../components/BottomTab/components/RoundButton';
import Search from '../components/Svgs/Search';
import {UpdateFloatingButtonBarProps, GlobalStateContext} from '../context';
import ToggleButton from '../components/ToggleButton';
import {useFocusEffect, useNavigation} from '@react-navigation/native';

const RoomList = props => {
  const updateFloatingButtonBarProps = React.useContext(
    UpdateFloatingButtonBarProps,
  );
  const globalState = React.useContext(GlobalStateContext);
  const navigation = useNavigation();
  const [role, setRole] = React.useState('SUBSCRIBER');

  useFocusEffect(
    React.useCallback(() => {
      updateFloatingButtonBarProps({
        type: 'change',
        payload: {
          children: (
            <View style={styles.container}>
              <ToggleButton
                handlePress={this.switchConnection}
                currentValue={role}
              />
              <RoundButton
                btnBackground="dark"
                handlePress={() => navigation.navigate('SearchRoom')}>
                <Search style={styles.icon} />
              </RoundButton>
            </View>
          ),
        },
      });

      const swipeStart = navigation.addListener('swipeStart', () => {
        globalState?.changeSlide(1);
      });
      const swipeStop = navigation.addListener('swipeEnd', () => {
        globalState?.changeSlide(0);
      });
      const blur = navigation.addListener('blur', () => {
        swipeStart();
        swipeStop();
      });

      return blur;
    }, [globalState?.changeSlide, navigation, updateFloatingButtonBarProps]),
  );

  return <RoomListInner {...props} role={role} setRole={setRole} />;
};
class RoomListInner extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rooms: [],
      checkChange: 0,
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
        role: this.props.role === 'PUBLISHER' ? 'SUBSCRIBER' : 'PUBLISHER',
      },
      // () => this.setFloatingBarContext(),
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
          role={this.props.role}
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

export default RoomList;
