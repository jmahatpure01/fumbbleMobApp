import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState, useEffect} from 'react';
import Voice from '@react-native-voice/voice';

const SpeechToText = () => {
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [isRecording, setIstRecording] = useState(false);

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStartHandler;
    Voice.onSpeechEnd = onSpeechEndHandler;
    Voice.onSpeechResults = onSpeechResultsHandler;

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

  const onSpeechResultsHandler = result => {
    setResult(result.value[0]);
  };

  const onStartRecording = async () => {
    try {
      await Voice.start('en-US');
      //   setIstRecording(true);
    } catch (err) {
      setError(err);
    }
  };

  const onStopRecording = async () => {
    try {
      await Voice.stop();
      //   setIstRecording(false);
    } catch (err) {
      setError(err);
    }
  };
  return (
    <View>
      <Text style={{color: 'white'}}>SpeechToText</Text>

      <Text style={{color: 'white'}}>{result}</Text>

      <TouchableOpacity
        onPress={isRecording ? onStopRecording : onStartRecording}>
        <Text style={{color: 'white'}}>{isRecording ? 'Stop' : 'Start'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SpeechToText;

const styles = StyleSheet.create({});
