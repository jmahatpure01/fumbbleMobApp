import React from 'react';
import defaultStyles from '../styles/default.style';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import SocketIOClient from 'socket.io-client';
import CONFIG from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Chat = () => {
  const [messages, setMessages] = React.useState([]);
  const [message, setMessage] = React.useState('');
  const [roomId, setRoomId] = React.useState('chatRoomOne');
  const socket = React.useRef();
  const username = React.useRef();

  React.useEffect(() => {
    socket.current = SocketIOClient(CONFIG.SERVER_URL);
    AsyncStorage.getItem('username').then(value => {
      username.current = value;
      socket.current.emit('joinChatRoom', {roomId, userId: value});
      socket.current.on('onMessage', data => {
        appendNewMessage(data.message);
      });
    });
  }, []);

  const sendMessage = () => {
    if (message) {
      const messageToBeSent = {
        message: message,
        sentOn: new Date(),
        senderId: username.current,
      };
      socket.current.emit('sendMessage', {message: messageToBeSent, roomId});
      appendNewMessage(messageToBeSent);
      setMessage('');
    }
  };

  const appendNewMessage = newMsg => {
    const oldMessages = [...messages];
    console.log(oldMessages);
    oldMessages.push(newMsg);
    oldMessages.sort(
      (msgOne, msgTwo) =>
        new Date(msgOne.sentOn).getUTCMilliseconds() -
        new Date(msgTwo.sentOn).getUTCMilliseconds(),
    );
    setMessages(oldMessages);
  };

  return (
    <View style={styles.container}>
      <Text style={defaultStyles.brandText}>Chat</Text>
      <View style={styles.chatBody}>
        {messages.map((message, idx) => (
          <View
            key={'message-' + idx}
            style={[
              styles.messageCont,
              {
                alignSelf:
                  message.senderId === username.current
                    ? 'flex-end'
                    : 'flex-start',
              },
            ]}>
            <Text style={styles.messageSender}>{message.senderId}</Text>
            <Text style={styles.messageText}>{message.message}</Text>
            <Text style={styles.timeText}>
              {message.sentOn?.toLocaleString()}
            </Text>
          </View>
        ))}
      </View>
      <View style={styles.msgInputCont}>
        <TextInput
          style={styles.msgInput}
          defaultValue={message}
          keyboardType="default"
          placeholder="Type here..."
          onChangeText={text => setMessage(text)}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendBtnText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: '#222222',
    width: '100%',
    height: '100%',
    alignItems: 'center',
  },
  msgInputCont: {
    flexDirection: 'row',
    backgroundColor: '#333333',
    height: 50,
    marginHorizontal: '2%',
    borderRadius: 35,
    width: '96%',
    marginBottom: 10,
  },
  msgInput: {
    backgroundColor: 'transparent',
    color: 'white',
    fontSize: 16,
    paddingLeft: 16,
    width: '75%',
  },
  sendBtn: {
    borderRadius: 26,
    height: 46,
    margin: 2,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5855d6',
    color: 'white',
    alignSelf: 'flex-end',
  },
  sendBtnText: {
    color: 'white',
    fontSize: 16,
  },
  messageCont: {
    flexDirection: 'column',
    backgroundColor: '#333333',
    borderRadius: 20,
    padding: 10,
  },
  messageSender: {
    color: 'white',
    fontSize: 8,
    textAlign: 'left',
  },
  messageText: {
    color: 'white',
    fontSize: 16,
  },
  chatBody: {
    flexDirection: 'column',
    width: '100%',
    height: '80%',
    paddingHorizontal: 16,
    gap: 16,
  },
  timeText: {
    fontSize: 7,
  },
});

export default Chat;
