import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {Component} from 'react';
import {Text, View, StyleSheet, Dimensions, Platform} from 'react-native';
import GoogleSignInButton from '../components/GoogleSignInButton';
import CONFIG from '../config';
import defaultStyles from '../styles/default.style';
import AppleSignInButton from '../components/AppleSignInButton';
const {height} = Dimensions.get('window');

export default class Login extends Component {
  constructor(props) {
    super(props);
  }

  async componentDidMount() {
    const token = await AsyncStorage.getItem('token');
    const username = await AsyncStorage.getItem('username');
    // await AsyncStorage.removeItem('picsUploaded');
    const picsUploaded = await AsyncStorage.getItem('picsUploaded');
    if (token && username && picsUploaded) {
      this.props.navigation.replace('Home');
    } else if (!picsUploaded && token && username) {
      this.props.navigation.replace('TakePictures');
    }
  }

  render() {
    return (
      <View style={styles.background}>
        <View style={styles.logo}>
          <Text style={defaultStyles.brandText}>Fumbble</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.contentText}>Live. Live</Text>
        </View>
        <View style={styles.footer}>
          <View style={{alignItems: 'center'}}>
            <Text style={styles.registeration}>Login / SignUp</Text>
            <View style={styles.loginUnderline}></View>
          </View>
          <View style={styles.termNconditionContainer}>
            <Text style={styles.termsNcondition}>
              By signing up you are agreeing to our{' '}
              <Text style={{textDecorationLine: 'underline'}}>
                Terms of use
              </Text>{' '}
              and{' '}
              <Text style={{textDecorationLine: 'underline'}}>
                Privacy Policy
              </Text>
            </Text>
          </View>
          <View style={styles.btnContainer}>
            {Platform.OS === 'android' ? <GoogleSignInButton /> : <AppleSignInButton /> }
          </View>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  background: {
    backgroundColor: '#000000',
    flex: 1,
    height: height,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  logo: {
    marginTop: '25%',
  },
  logoText: {
    fontFamily: 'Unbounded-Regular',
    fontSize: 46,
    fontWeight: '600',
    color: '#5855D6',
  },
  content: {
    borderColor: 'green',
    marginBottom: '40%',
    marginTop: '20%',
  },
  contentText: {
    fontSize: 30,
    color: '#EEEEEE',
    fontFamily: 'WorkSans-Regular',
  },
  footer: {
    borderColor: 'blue',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  registeration: {
    fontFamily: 'Unbounded-Regular',
    color: '#5855D6',
    fontSize: 18,
    marginBottom: 12,
  },
  loginUnderline: {
    height: 3,
    width: 45,
    backgroundColor: '#5855D6',
    marginBottom: 30,
  },
  termNconditionContainer: {
    width: '70%',
  },
  termsNcondition: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 11,
    fontFamily: 'WorkSans-Regular',
    maxWidth: 226,
    color: '#EEEEEE',
  },
  btnContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 400,
    height: 50,
  },
});
