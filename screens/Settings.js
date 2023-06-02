import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import React from 'react';
import FloatingButtonBar from '../components/FloatingButtonBar';
import RectangularButtons from '../components/BottomTab/components/RectangularButtons';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const screenWidth = Dimensions.get('screen').width;

const Settings = () => {
  const navigation = useNavigation();

  const logOut = async () => {
    await AsyncStorage.clear();
    const keys = await AsyncStorage.getAllKeys();
    const items = await AsyncStorage.multiGet(keys);
    console.log('items', items);
    navigation.reset({
      index: 0,
      routes: [{name: 'Login'}],
    });
  };
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>More</Text>
      <TouchableOpacity>
        <Text style={styles.subHeading}>My Room</Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={styles.subHeading}>Request a room</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{display: 'flex', flexDirection: 'row'}}>
        <Text style={styles.subHeading}>Room Invites</Text>
        <View style={styles.notifications}>
          <Text style={{color: '#ffffff', fontSize: 10}}>3</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={[styles.subHeading, styles.colorSubheading]}>
          Terms of use
        </Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={[styles.subHeading, styles.colorSubheading]}>
          Privacy Policy
        </Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={[styles.subHeading, styles.colorSubheading]}>
          Contact Us
        </Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={[styles.subHeading, styles.colorSubheading]}>Rate Us</Text>
      </TouchableOpacity>
      <FloatingButtonBar>
        <View style={styles.tabbarContainer}>
          <RectangularButtons
            btnTitle="Edit Profile"
            customStyles="regular"
            btnBackground="activeWhite"
            pressHandler={() => navigation.navigate('UserProfile')}
          />
          <RectangularButtons
            btnTitle="Log Out"
            customStyles="regular"
            btnBackground="active"
            pressHandler={() => logOut()}
          />
        </View>
      </FloatingButtonBar>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    marginTop: '15%',
    // paddingHorizontal: '10%',
    flex: 1,
  },
  heading: {
    fontSize: 30,
    fontFamily: 'Urbanist-Medium',
    color: '#ffffff',
    marginVertical: 17,
    marginLeft: '10%',
  },
  subHeading: {
    fontSize: 19,
    fontFamily: 'Urbanist-Medium',
    color: '#ffffff',
    marginBottom: 13,
    marginLeft: '10%',
  },
  colorSubheading: {
    color: '#5855D6',
  },
  notifications: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: '#5855D6',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
    marginLeft: 5,
  },
  tabbarContainer: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
});
