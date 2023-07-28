import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import {MotiView} from 'moti';

const TextInputField = ({
  inputFieldTitle,
  inputType,
  customStyle,
  size,
  handleInputChange,
  value,
  maxLength,
}) => {
  // const [value, setValue] = useState('');

  const smallInputField = {
    width: '40%',
    flex: 1,
  };

  const profilepageStyle = {
    inputField: {
      fontSize: 15,
    },
    inputHeader: {
      fontSize: 15,
      textAlign: 'left',
      marginLeft: 12,
      marginBottom: 14,
    },
    inputFieldContainer: {
      height: 44,
      marginBottom: 28,
    },
  };

  return (
    <MotiView
      style={[styles.inputContainer, size === 'small' && smallInputField]}
      from={{
        translateX: 200,
        // opacity: 0
      }}
      animate={{
        // opacity: 1,
        translateX: 0,
        easing: 'ease-in-out',
      }}
      transition={{
        type: 'timing',
        duration: 300,
      }}>
      {/* <View style={[styles.inputContainer, size === "small" && smallInputField]}> */}
      <Text
        style={[
          styles.inputHeader,
          customStyle === 'profilePage' && profilepageStyle.inputHeader,
        ]}>
        {inputFieldTitle}
      </Text>

      <TouchableOpacity
        style={[
          styles.inputFieldContainer,
          customStyle === 'profilePage' && profilepageStyle.inputFieldContainer,
          // inputFieldTitle === 'Mobile Number' && {
          //   flexDirection: 'row',
          //   borderWidth: 1,
          //   borderColor: 'red',
          //   // justifyContent: 'center',
          //   alignItems: 'center',
          // },
        ]}>
        {inputFieldTitle === 'Mobile Number' && (
          <Text
            style={{
              color: '#FFFFFF',
              fontFamily: 'Urbanist-Medium',
              fontSize: 16,
              position: 'absolute',
              left: 70,
            }}>
            +91
          </Text>
        )}
        <TextInput
          // value={value}
          defaultValue={value}
          // onChangeText={val => setValue(val)}
          onChangeText={handleInputChange}
          style={[
            styles.inputField,
            customStyle === 'profilePage' && profilepageStyle.inputField,
          ]}
          keyboardType={inputType}
          maxLength={maxLength}
          returnKeyType='done'
        />
      </TouchableOpacity>
      {/* </View> */}
    </MotiView>
  );
};

export default TextInputField;

const styles = StyleSheet.create({
  inputContainer: {
    width: '80%',
    flex: 1,
  },
  inputHeader: {
    width: '100%',
    color: '#EEEEEE',
    fontSize: 27,
    fontFamily: 'WorkSans-Regular',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputField: {
    color: '#FFFFFF',
    fontSize: 16,
    // fontSize: 12,
    fontFamily: 'WorkSans-Regular',
    fontWeight: '500',
    width: '100%',
    height: '100%',
    textAlign: 'center',
  },
  inputFieldContainer: {
    backgroundColor: '#333333',
    height: 50,
    // height: 36,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
