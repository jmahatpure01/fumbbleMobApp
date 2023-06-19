import {
  Dimensions,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import TextInputField from '../OnboardingScreens/components/TextInputField';
import OnboardingScreenDropdown from '../OnboardingScreens/components/OnboardingScreenDropdown';
import OnboardingScreenButton from '../OnboardingScreens/components/OnboardingScreenButton';
import FloatingButtonBar from '../FloatingButtonBar';
import RectangularButtons from '../BottomTab/components/RectangularButtons';
const {screenWidth} = Dimensions.get('window');

const UserProfile = () => {
  return (
    <View style={styles.profileScreen}>
      <ScrollView style={{marginTop: 10}} showsVerticalScrollIndicator={false}>
        <View style={styles.profile}>
          <View style={styles.profileImgContainer}>
            <ImageBackground
              source={require('../../assets/images/profileImg2.png')}
              style={styles.profileImg}></ImageBackground>
          </View>
          <Text style={styles.userName}>@username</Text>
        </View>
        <View style={styles.profileDetails}>
          <TextInputField
            inputFieldTitle="Full Name"
            customStyle="profilePage"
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
          <OnboardingScreenDropdown
            dropdownTitle="City"
            customStyle="profilePage"
          />
          <TextInputField
            inputFieldTitle="Age in years"
            inputType="numeric"
            customStyle="profilePage"
          />
          <View
            style={{width: '100%', alignItems: 'center', marginBottom: 110}}>
            <OnboardingScreenDropdown
              dropdownTitle="Sex"
              customStyle="profilePage"
            />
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
  },
  userName: {
    color: '#FFFFFF',
    marginTop: 20,
    textAlign: 'center',
    fontSize: 18,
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
