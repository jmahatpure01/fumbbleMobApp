import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import TextInputField from '../OnboardingScreens/components/TextInputField';
import OnboardingScreenDropdown from '../OnboardingScreens/components/OnboardingScreenDropdown';
import OnboardingScreenButton from '../OnboardingScreens/components/OnboardingScreenButton';
import FloatingButtonBar from '../FloatingButtonBar';
import RectangularButtons from '../BottomTab/components/RectangularButtons';
import CONFIG from '../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomDropdown from '../OnboardingScreens/components/CustomDropdown';
import Pencil from '../Svgs/Pencil';
const {screenWidth} = Dimensions.get('window');

const UserProfile = () => {
  const [data, setData] = useState([]);
  // const [username, setUsername] = useState('');
  useEffect(() => {
    const fetchUserInfo = async () => {
      const token = await AsyncStorage.getItem('token');
      const userName = await AsyncStorage.getItem('username');
      // setUsername(userName);
      if (token && userName) {
        const response = await fetch(
          CONFIG.SERVER_URL + `getUser/${userName}`,
          {
            method: 'GET',
            headers: {
              Authorization: token,
            },
          },
        );
        if (response.ok) {
          const json = await response.json();
          setData(json?.user);
        } else {
          console.log(response);
        }
      }
    };
    fetchUserInfo();
    console.log('user data', data);
  }, []);

  return (
    <View style={styles.profileScreen}>
      <ScrollView style={{marginTop: 10}} showsVerticalScrollIndicator={false}>
        <View style={styles.profile}>
          <View style={styles.profileImgContainer}>
            <ImageBackground
              source={require('../../assets/images/profileImg2.png')}
              style={styles.profileImg}>
              <TouchableOpacity>
                <Pencil style={{width: 18, height: 18}} />
              </TouchableOpacity>
            </ImageBackground>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <Text style={styles.userName}>@{data?.username}</Text>
            <TouchableOpacity style={{paddingTop: 18, marginLeft: 5}}>
              <Pencil style={{width: 18, height: 18}} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.profileDetails}>
          <TextInputField
            inputFieldTitle="Full Name"
            customStyle="profilePage"
            value={data?.name}
          />
          <TextInputField
            inputFieldTitle="Mobile Number"
            inputType="numeric"
            customStyle="profilePage"
          />
          <OnboardingScreenButton
            btnText="Send OTP"
            customStyle="profilePage"
            // nextRoute="Room_Details"
            // navigation={navigation}
          />
          <TextInputField
            inputFieldTitle="OTP"
            inputType="numeric"
            customStyle="profilePage"
          />
          {/* <OnboardingScreenDropdown
            dropdownTitle="City"
            customStyle="profilePage"
          /> */}
          <CustomDropdown inputFieldTitle="City" dropdownValue={data?.city} />
          <TextInputField
            inputFieldTitle="Age in years"
            inputType="numeric"
            customStyle="profilePage"
            value={data?.age?.toString()}
          />
          <View
            style={{width: '100%', alignItems: 'center', marginBottom: 150}}>
            {/* <OnboardingScreenDropdown
              dropdownTitle="Sex"
              customStyle="profilePage"
            /> */}
            <CustomDropdown inputFieldTitle="Sex" dropdownValue={data?.sex} />
          </View>
        </View>
      </ScrollView>
      <FloatingButtonBar>
        <View style={styles.floatingbarContainer}>
          <RectangularButtons
            btnTitle="Discard"
            customStyles="medium"
            btnBackground="activeWhite"
            // pressHandler={() => navigation.navigate('UserProfile')}
          />
          <RectangularButtons
            btnTitle="Save"
            customStyles="medium"
            btnBackground="active"
            // pressHandler={() => navigation.navigate('Settings')}
          />
        </View>
      </FloatingButtonBar>
    </View>
  );
};

export default UserProfile;

const styles = StyleSheet.create({
  profileScreen: {
    width: screenWidth,
    // height: screenHeight,
    // paddingVertical: 10,
    // paddingBottom: 10,
  },
  profile: {
    width: '100%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImgContainer: {
    width: 120,
    height: 120,
    borderWidth: 1,
    borderColor: '#333333',
    padding: 6,
    borderRadius: 20,
  },
  profileImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    opacity: 0.52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    color: '#FFFFFF',
    marginTop: 20,
    textAlign: 'center',
    fontSize: 18,
    fontFamily: 'Urbanist-Medium',
  },
  profileDetails: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingbarContainer: {
    // borderWidth:1,
    // borderColor:'red',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
