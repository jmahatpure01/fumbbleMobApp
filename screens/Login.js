import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {Component} from 'react';
import {Text, View, StyleSheet, Dimensions, TextInput} from 'react-native';
import GoogleSignInButton from '../components/GoogleSignInButton';
import CONFIG from '../config';
import defaultStyles from '../styles/default.style';
import Button from '../components/Button';
const {height} = Dimensions.get('window');

export default class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      token: '',
    };
  }

  async componentDidMount() {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      const response = await fetch(CONFIG.SERVER_URL + 'getUser/' + token);
      if (response.ok) {
        const json = await response.json();
        AsyncStorage.setItem('username', json.user?.email?.split('@')[0]);
      }
      this.props.navigation.replace('Home');
    }
  }

  render() {
    return (
      <View style={[defaultStyles.centerContainer, styles.loginContainer]}>
        <Text style={defaultStyles.brandText}>Fumbble</Text>
        <View style={styles.loginTextContainer}>
          <Text style={styles.loginText}>Login / Sign up</Text>
          <View style={defaultStyles.blueLine} />
        </View>
        <Text style={styles.agreementText}>
          By signing up you are agreeing to our Terms of use and Privacy Policy
        </Text>
        <GoogleSignInButton />
        <TextInput
          style={{backgroundColor: 'white'}}
          onChangeText={text => this.setState({token: text})}
        />
        <Button
          text="set"
          onPress={() => AsyncStorage.setItem('token', this.state.token)}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  loginContainer: {
    height: height,
    borderWidth: 1,
    justifyContent: 'space-evenly',
    paddingBottom: '10%',
    paddingTop: '15%',
  },
  loginText: {
    fontFamily: 'Unbounded-Regular',
    color: '#5855D6',
    fontSize: 18,
    marginBottom: 12,
  },
  loginTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  agreementText: {
    fontSize: 11,
    fontFamily: 'Urbanist-SemiBold',
    maxWidth: 226,
    textAlign: 'center',
    color: '#EEEEEE',
  },
});
