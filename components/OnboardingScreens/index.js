import {StyleSheet, Text, View} from 'react-native';
import {Dimensions} from 'react-native';
import React, {useState, useEffect} from 'react';
import {MotiText} from 'moti';
import TextInputField from './components/TextInputField';
import OnboardingScreenDropdown from './components/OnboardingScreenDropdown';
import OnboardingScreenButton from './components/OnboardingScreenButton';
import defaultStyles from '../../styles/default.style';
import InputSexDropdown from './components/InputSexDropdown';
import OnboardOTPinput from './components/OnboardOTPinput';
const {screenHeight, screenWidth} = Dimensions.get('screen');

const OnboardingScreens = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fullname, setFullname] = useState('');
  const [otp, setOtp] = useState('');
  const [city, setCity] = useState('');
  const [sex, setSex] = useState('');
  const [age, setAge] = useState('');

  const onboardingData = [
    {
      id: 0,
      // onboardComponent:<InputMobileNumber />
      btnText: 'Send OTP',
      onboardComponent: (
        <TextInputField
          inputFieldTitle="Mobile Number"
          inputType="numeric"
          value={phoneNumber}
          handleInputChange={value => setPhoneNumber(value)}
        />
      ),
    },
    {
      id: 1,
      btnText: 'Submit',
      onboardComponent: (
        // <TextInputField
        //   inputFieldTitle="Enter OTP"
        //   inputType="numeric"
        //   size="small"
        // />
        <OnboardOTPinput />
      ),
    },
    {
      id: 3,
      btnText: 'Submit',
      onboardComponent: (
        <TextInputField
          inputFieldTitle="Enter Age"
          inputType="numeric"
          size="small"
          value={age}
          handleInputChange={value => setAge(value)}
        />
      ),
    },
    {
      id: 3,
      btnText: 'Ready',
      onboardComponent: (
        <MotiText
          style={styles.congrats}
          from={{
            translateX: 200,
            // opacity: 0,
          }}
          animate={{
            // opacity: 1,
            translateX: 0,
            // type: "timing",
            // duration: 100,
            // easing: "ease-in",
          }}
          transition={{
            type: 'timing',
            duration: 300,
          }}>
          {/* <Text style={styles.content}> */}
          Perfect!{'\n'}Now this time to{'\n'} see, how you look
          {/* </Text> */}
        </MotiText>
      ),
    },
    {
      id: 4,
      btnText: 'Submit',
      onboardComponent: (
        <TextInputField
          inputFieldTitle="Full Name"
          value={fullname}
          handleInputChange={value => setFullname(value)}
        />
      ),
    },
    {
      id: 5,
      btnText: 'Submit',
      onboardComponent: <OnboardingScreenDropdown dropdownTitle="City" />,
    },
    {
      id: 6,
      btnText: 'Submit',
      onboardComponent: (
        // <OnboardingScreenDropdown dropdownTitle="Sex" />
        <InputSexDropdown />
      ),
    },
  ];

  const [currentPageId, setCurrentPageId] = useState(onboardingData[0].id);

  useEffect(() => {
    console.log(fullname);
  }, [fullname]);

  return (
    <View style={styles.background}>
      <View style={styles.logo}>
        <Text style={defaultStyles.brandText}>Fumbble</Text>
      </View>
      <View width={screenWidth} style={styles.content}>
        {onboardingData[currentPageId].onboardComponent}
        <OnboardingScreenButton
          onBtnPress={currentPageId => setCurrentPageId(currentPageId)}
          btnText={onboardingData[currentPageId].btnText}
          btnCompId={currentPageId}
          dataSize={onboardingData.length}
        />
      </View>
    </View>
  );
};

export default OnboardingScreens;

const styles = StyleSheet.create({
  background: {
    width: screenWidth,
    height: screenHeight,
    backgroundColor: '#000000',
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  logo: {
    marginTop: '5%',
  },
  logoText: {
    fontSize: 46,
    fontWeight: '600',
    color: '#5855D6',
  },
  content: {
    height: '55%',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: -50,
  },
  congrats: {
    color: 'white',
    fontSize: 30,
    textAlign: 'center',
    fontWeight: '300',
  },
});
