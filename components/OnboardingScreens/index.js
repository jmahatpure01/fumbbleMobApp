import {StyleSheet, Text, View} from 'react-native';
import {Dimensions} from 'react-native';
import React, {useState} from 'react';
import {MotiText} from 'moti';
import TextInputField from './components/TextInputField';
import OnboardingScreenDropdown from './components/OnboardingScreenDropdown';
import OnboardingScreenButton from './components/OnboardingScreenButton';
import defaultStyles from '../../styles/default.style';
import InputSexDropdown from './components/InputSexDropdown';
import OnboardOTPinput from './components/OnboardOTPinput';
import CONFIG from '../../config';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {useNavigation} from '@react-navigation/native';
const {screenHeight, screenWidth} = Dimensions.get('screen');

const OnboardingScreens = (props) => {
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fullname, setFullname] = useState('');
  const [otp, setOtp] = useState('');
  const [city, setCity] = useState('');
  const [sex, setSex] = useState('');
  const [age, setAge] = useState('');

  const cityDropdownData = [
    {
      id: 1,
      city: 'Pune',
    },
    {
      id: 2,
      city: 'Bhopal',
    },
    {
      id: 3,
      city: 'Mumbai',
    },
  ];

  const onboardingData = [
    // {
    //   id: 0,
    //   btnText: 'Send OTP',
    //   onboardComponent: (
    //     <TextInputField
    //       inputFieldTitle="Mobile Number"
    //       inputType="numeric"
    //       value={phoneNumber}
    //       handleInputChange={value => setPhoneNumber(value)}
    //       maxLength={10}
    //     />
    //   ),
    //   btnFunction: function () {
    //     if (phoneNumber.length === 10) {
    //       setCurrentPageId(currentPageId + 1);
    //     } else {
    //       setCurrentPageId(currentPageId);
    //     }
    //   },
    // },
    // {
    //   id: 1,
    //   btnText: 'Submit',
    //   onboardComponent: (
    //     <OnboardOTPinput
    //       value={otp}
    //       handleInputChange={value => setOtp(value)}
    //     />
    //   ),
    //   btnFunction: function () {
    //     if (otp.length === 6) {
    //       setCurrentPageId(currentPageId + 1);
    //     } else {
    //       setCurrentPageId(currentPageId);
    //     }
    //   },
    // },
    {
      id: 0,
      btnText: 'Submit',
      onboardComponent: (
        <TextInputField
          inputFieldTitle="Full Name"
          value={fullname}
          handleInputChange={value => setFullname(value)}
        />
      ),
      btnFunction: function () {
        const re = /^[A-Za-z ]+$/;
        if (fullname.length > 0 && re.test(fullname)) {
          setCurrentPageId(currentPageId + 1);
        } else {
          setCurrentPageId(currentPageId);
        }
      },
    },
    {
      id: 1,
      btnText: 'Submit',
      onboardComponent: (
        <TextInputField
          inputFieldTitle="Enter Age"
          inputType="numeric"
          size="small"
          value={age}
          handleInputChange={value => setAge(value)}
          maxLength={3}
        />
      ),
      btnFunction: function () {
        if (age.length > 0 && age.length <= 3) {
          setCurrentPageId(currentPageId + 1);
        } else {
          setCurrentPageId(currentPageId);
        }
      },
    },
    {
      id: 2,
      btnText: 'Ready',
      onboardComponent: (
        <MotiText
          style={styles.congrats}
          from={{
            translateX: 200,
          }}
          animate={{
            translateX: 0,
          }}
          transition={{
            type: 'timing',
            duration: 300,
          }}>
          Perfect!{'\n'}Now this time to{'\n'} see, how you look
        </MotiText>
      ),
      btnFunction: function () {
        setCurrentPageId(currentPageId + 1);
      },
    },
    // {
    //   id: 2,
    //   btnText: 'Submit',
    //   onboardComponent: (
    //     <TextInputField
    //       inputFieldTitle="Full Name"
    //       value={fullname}
    //       handleInputChange={value => setFullname(value)}
    //     />
    //   ),
    //   btnFunction: function () {
    //     const re = /^[A-Za-z ]+$/;
    //     if (fullname.length > 0 && re.test(fullname)) {
    //       setCurrentPageId(currentPageId + 1);
    //     } else {
    //       setCurrentPageId(currentPageId);
    //     }
    //   },
    // },
    {
      id: 3,
      btnText: 'Submit',
      onboardComponent: (
        <OnboardingScreenDropdown
          dropdownTitle="City"
          data={cityDropdownData}
          getValue={city => setCity(city)}
        />
      ),
      btnFunction: function () {
        setCurrentPageId(currentPageId + 1);
      },
    },
    {
      id: 4,
      btnText: 'Submit',
      onboardComponent: <InputSexDropdown getValue={sex => setSex(sex)} />,
      btnFunction: async function () {
        try {
          const userInfo = {
            email: props.route.params.userInfo ? props.route.params.userInfo.user?.email : props.route.params.appleAuthRequestResponse?.email,
            id: props.route.params.userInfo ? props.route.params.userInfo.user?.id : props.route.params.appleAuthRequestResponse?.user
          }

          const response = await fetch(CONFIG.SERVER_URL + 'signup', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: userInfo?.email,
              socialId: userInfo?.id,
              name: fullname,
              sex: sex,
              city: city,
              age: age,
            }),
          });
          console.log('signup resp', response);
          if (response.ok) {
            navigation.replace('Home');
          }
          // .then(response => {
          //   console.log('response', response);
          //   if (response.ok) {
          //     navigation.replace('Home');
          //   }
          // });
        } catch (error) {
          if (error.code === statusCodes.SIGN_IN_CANCELLED) {
            // user cancelled the login flow
          } else if (error.code === statusCodes.IN_PROGRESS) {
            // operation (e.g. sign in) is in progress already
          } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
            // play services not available or outdated
          } else {
            // some other error happened
          }
        }
      },
    },
  ];

  const [currentPageId, setCurrentPageId] = useState(onboardingData[0].id);

  return (
    <View style={styles.background}>
      <View style={styles.logo}>
        <Text style={defaultStyles.brandText}>Fumbble</Text>
      </View>
      <View width={screenWidth} style={styles.content}>
        {onboardingData[currentPageId].onboardComponent}
        <OnboardingScreenButton
          // onBtnPress={currentPageId => setCurrentPageId(currentPageId)}
          pressHandler={onboardingData[currentPageId].btnFunction}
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
    fontFamily: 'WorkSans-Regular',
  },
});
