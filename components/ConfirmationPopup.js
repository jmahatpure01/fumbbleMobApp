import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import Button from './Button';

const ConfirmationPopup = props => {
  console.log(props.image);
  return (
    <View style={styles.container}>
      {/* <Image
        source={{uri: props.image}}
        style={{
          zIndex: 20,
          width: 200,
          height: 200,
          borderColor: 'grey',
          borderWidth: 1,
        }}
      /> */}
      <View style={styles.textCont}>
        <Text style={styles.text}>{props.msg}</Text>
      </View>
      <View style={styles.btnRow}>
        <Button
          style={styles.yesBtn}
          text={props.yesBtn}
          onPress={props.yesBtnMethod}
        />
        <Button
          style={styles.noBtn}
          textStyle={styles.noBtnText}
          text={props.noBtn}
          onPress={props.noBtnMethod}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 10,
    flexDirection: 'column',
    maxWidth: '80%',
    marginLeft: '10%',
    marginRight: '10%',
    bottom: 36,
  },
  textCont: {
    backgroundColor: 'white',
    borderRadius: 19,
    marginBottom: 12,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'black',
    fontFamily: 'Urbanist-Medium',
    fontSize: 12,
    lineHeight: 14.4,
    fontWeight: '500',
  },
  btnRow: {
    flexDirection: 'row',
    backgroundColor: 'black',
    height: 48,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: 'space-between',
    width: '100%',
    borderRadius: 50,
  },
  yesBtn: {
    backgroundColor: '#C42E2E',
    maxWidth: 122,
  },
  noBtn: {
    backgroundColor: '#EEEEEE',
    maxWidth: 122,
  },
  noBtnText: {
    color: 'black',
  },
});

export default ConfirmationPopup;
