import React, {Component} from 'react';
import SocketIOClient from 'socket.io-client';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  Dimensions,
} from 'react-native';
import defaultStyles from '../styles/default.style';
import FloatingButtonBar from '../components/FloatingButtonBar';
import Button from '../components/Button';
import Mic from '../components/Svgs/Mic';
import MicOff from '../components/Svgs/MicOff';
import {
  RTCPeerConnection,
  RTCSessionDescription,
  RTCView,
  RTCIceCandidate,
  sendICEcandidate,
  MediaStream,
  MediaStreamTrack,
  mediaDevices,
  registerGlobals,
} from 'react-native-webrtc';
import CONFIG from '../config';
import InCallManager from 'react-native-incall-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {height} = Dimensions.get('window');
export default class P2PRoom extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      audio: false,
      localMediaStream: null,
      remoteMediaStream: null,
      participantId: '',
      dataConnection: null,
      intervalId: null,
      isStreamAvailable: false,
      peer: null,
      peerConnection: null,
      socket: null,
      roomId: '',
    };
  }

  async componentDidMount() {
    try {
      const token = await AsyncStorage.getItem('token');
      let roomId = this.state.roomId;
      let participantId, remoteMediaStream, dataConnection;
      if (!roomId) {
        const response = await fetch(
          CONFIG.SERVER_URL + 'get-room/' + this.state.roomId,
          {
            method: 'GET',
            headers: {
              authorization: token,
            },
          },
        );
        if (response.ok) {
          const json = await response.json();
          roomId = json.roomId;
        } else {
          return;
        }
      }
      registerGlobals();
      // This establishes your WebSocket connection
      // const peer = new Peer(token, {
      //   path: '/peerjs',
      //   host: CONFIG.HOST,
      //   port: '',
      //   secure: true,
      //   debug: 3,
      // });
      const socket = SocketIOClient(CONFIG.SERVER_URL, {
        query: {
          callerId: token,
        },
      });

      const sourceInfos = await mediaDevices.enumerateDevices();
      let videoSourceId;
      for (let i = 0; i < sourceInfos.length; i++) {
        const sourceInfo = sourceInfos[i];
        if (sourceInfo.kind === 'videoinput' && sourceInfo.facing === 'user') {
          videoSourceId = sourceInfo.deviceId;
        }
      }

      let mediaConstraints = {
        audio: true,
        video: {
          mandatory: {
            minWidth: 300, // Provide your own width, height and frame rate here
            minHeight: 400,
            minFrameRate: 30,
          },
          facingMode: 'user',
          optional: videoSourceId ? [{sourceId: videoSourceId}] : [],
        },
      };

      const mediaStream = await mediaDevices.getUserMedia(mediaConstraints);

      let peerConstraints = {
        iceServers: [
          {
            urls: 'stun:stun.l.google.com:19302',
          },
          {
            urls: 'stun:stun1.l.google.com:19302',
          },
          {
            urls: 'stun:stun2.l.google.com:19302',
          },
        ],
      };

      let peerConnection = new RTCPeerConnection(peerConstraints);
      peerConnection.addStream(mediaStream);

      peerConnection.addEventListener('negotiationneeded', event => {
        // You can start the offer stages here.
        // Be careful as this event can be called multiple times.
        console.log('roomId', this.state.roomId, event);
        socket.emit('join-room', this.state.roomId, token);
      });

      peerConnection.onaddstream = event => {
        console.log('onaddstream', event);
        this.setState({remoteMediaStream: event.stream});
      };

      socket.on('user-connected', userId => {
        console.log('user-connected', userId);
        participantId = userId;
        let sessionConstraints = {
          mandatory: {
            OfferToReceiveAudio: true,
            OfferToReceiveVideo: true,
            VoiceActivityDetection: true,
          },
        };
        // 1. Alice runs the `createOffer` method for getting SDP.
        peerConnection
          .createOffer(sessionConstraints)
          .then(sessionDescription => {
            // 2. Alice sets the local description using `setLocalDescription`.
            peerConnection.setLocalDescription(sessionDescription).then(() => {
              // 3. Send this session description to Bob uisng socket
              socket.emit('call', {
                calleeId: userId,
                callerId: token,
                roomId,
                rtcMessage: sessionDescription,
              });
            });
          });
      });
      socket.on('user-disconnected', userId => {
        if (userId === this.state.participantId) {
          this.setState({remoteMediaStream: null});
          // removeOldVideo();
          // document.getElementById('loader').style.display = 'flex';
        }
      });

      socket.on('newCall', data => {
        // remoteRTCMessage.current = data.rtcMessage;
        // console.log('newCall', data);
        participantId = data.callerId;
        // setType('INCOMING_CALL');
        peerConnection.setRemoteDescription(
          new RTCSessionDescription(data.rtcMessage),
        );

        // 5. Bob runs the `createAnswer` method
        peerConnection.createAnswer().then(sessionDescription => {
          // 6. Bob sets that as the local description and sends it to Alice
          peerConnection.setLocalDescription(sessionDescription).then(() => {
            socket.emit('answerCall', {
              callerId: participantId,
              roomId,
              calleeId: token,
              rtcMessage: sessionDescription,
            });
          });
        });
      });

      socket.on('callAnswered', data => {
        // 7. When Alice gets Bob's session description, she sets that as the remote description with `setRemoteDescription` method.
        // console.log(peerConnection.setRemoteDescription, data);
        // remoteRTCMessage.current = data.rtcMessage;
        peerConnection.setRemoteDescription(
          new RTCSessionDescription(data.rtcMessage),
        );
        // setType('WEBRTC_ROOM');
      });

      socket.on('ICEcandidate', data => {
        /* This event is for exchangin Candidates. */
        let message = data.rtcMessage;
        console.log('ICE', message);
        // When Bob gets a candidate message from Alice, he calls `addIceCandidate` to add the candidate to the remote peer description.

        if (peerConnection) {
          peerConnection
            .addIceCandidate(new RTCIceCandidate(message.candidate))
            .then(data => {
              console.log('SUCCESS');
            })
            .catch(err => {
              console.log('Error', err);
            });
        }
      });

      peerConnection.onicecandidate = event => {
        if (event.candidate) {
          console.log(event.candidate);
          // Alice sends serialized candidate data to Bob using Socket
          socket.emit('ICEcandidate', {
            calleeId: this.state.participantId,
            roomId,
            sender: token,
            rtcMessage: {
              label: event.candidate.sdpMLineIndex,
              id: event.candidate.sdpMid,
              candidate: event.candidate.candidate,
            },
          });
        } else {
          console.log('End of candidates.');
        }
      };

      peerConnection.addEventListener('icecandidateerror', event => {
        // You can ignore some candidate errors.
        // Connections can still be made even when errors occur.
        console.log('iceCandidateError', event);
      });

      peerConnection.onconnectionstatechange = function (event) {
        // Handle the connection state change
        console.log('connectionStateChange', event);
        if (event.target.connectionState === 'connected') {
          // Add the remote video stream to the remote video element
          this.setState({remoteMediaStream: peerConnection.remoteStreams[0]});
        }
      };

      InCallManager.start();
      InCallManager.setKeepScreenOn(true);
      InCallManager.setForceSpeakerphoneOn(true);

      this.setState({
        loading: false,
        localMediaStream: mediaStream,
        // peer,
        peerConnection,
        socket,
        roomId,
        remoteMediaStream,
        participantId,
        dataConnection,
      });
    } catch (err) {
      // Handle Error
      console.log(err);
    }
  }

  componentWillUnmount() {
    InCallManager.stop();
    // this.peer?.destroy();
    this.state.peerConnection?.close();
    this.state.socket?.off('newCall');
    this.state.socket?.off('callAnswered');
    this.state.socket?.off('ICEcandidate');
    this.setState({
      localMediaStream: null,
      remoteMediaStream: null,
      roomId: '',
    });
  }

  render() {
    return this.state.loading ? (
      <View style={defaultStyles.loaderContainer}>
        <ActivityIndicator color={'white'} />
        <Text style={defaultStyles.loaderText}>Connecting...</Text>
      </View>
    ) : (
      <View style={[defaultStyles.flexContainer]}>
        <Text style={{color: 'white'}}>
          {this.state.remoteMediaStream?.toURL()}
        </Text>
        {this.state.remoteMediaStream?.toURL() ? (
          <RTCView
            zOrder={1}
            objectFit="cover"
            style={{
              width: '100%',
              height: '50%',
              flex: 1,
              backgroundColor: '#050A0E',
            }}
            mirror={true}
            streamURL={this.state.remoteMediaStream?.toURL()}
          />
        ) : (
          <></>
        )}
        <RTCView
          zOrder={0}
          objectFit="cover"
          mirror={true}
          style={{width: '100%', height: '50%'}}
          streamURL={this.state.localMediaStream?.toURL()}
        />
        <FloatingButtonBar>
          <Button
            style={[
              styles.micBtn,
              !this.state.audio ? styles.disabledBtn : null,
            ]}
            onPress={() => this.muteUnmuteMic()}>
            {this.state.audio ? (
              <Mic style={styles.micImage} color="white" />
            ) : (
              <MicOff style={styles.micImage} color="white" />
            )}
          </Button>
        </FloatingButtonBar>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  micImage: {
    height: 15,
    width: 12,
  },
});
