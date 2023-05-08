import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState, useEffect} from 'react';
import Voice from '@react-native-voice/voice';
import MicOff from './Svgs/MicOff';
import Mic from './Svgs/Mic';
import RoundButton from './BottomTab/components/RoundButton';

const SpeechToText = ({handleSpeech}) => {
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [isRecording, setIstRecording] = useState(false);

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStartHandler;
    Voice.onSpeechEnd = onSpeechEndHandler;
    Voice.onSpeechResults = handleSpeech;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const onSpeechStartHandler = e => {
    // console.log('start', e);
    setIstRecording(true);
  };

  const onSpeechEndHandler = e => {
    // console.log('end', e);
    setIstRecording(false);
  };

  // const onSpeechResultsHandler = result => {
  //   setResult(result.value[0]);
  // };

  const onStartRecording = async () => {
    try {
      await Voice.start('en-US');
      setIstRecording(true);
    } catch (err) {
      setError(err);
    }
  };

  const onStopRecording = async () => {
    try {
      await Voice.stop();
      setIstRecording(false);
    } catch (err) {
      setError(err);
    }
  };
  return (
    <>
      {isRecording ? (
        <RoundButton btnBackground="dark" handlePress={onStopRecording}>
          <Mic color="white" style={styles.icon} />
        </RoundButton>
      ) : (
        <RoundButton btnBackground="dark" handlePress={onStartRecording}>
          <MicOff color="white" style={styles.icon} />
        </RoundButton>
      )}
    </>
  );
};

export default SpeechToText;

const styles = StyleSheet.create({
  icon: {
    width: 14,
    height: 14,
  },
});
