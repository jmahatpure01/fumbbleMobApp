import React, {Component} from 'react';

import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import defaultStyles from '../styles/default.style';
import FloatingButtonBar from '../components/FloatingButtonBar';
import Button from '../components/Button';
import Mic from '../components/Svgs/Mic';
import MicOff from '../components/Svgs/MicOff';
import {
  ScreenCapturePickerView,
  RTCPeerConnection,
  RTCIceCandidate,
  RTCSessionDescription,
  RTCView,
  MediaStream,
  MediaStreamTrack,
  mediaDevices,
  registerGlobals,
} from 'react-native-webrtc';
import CONFIG from '../config';

export default class P2PRoom extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      audio: false,
      localMediaStream: null,
      remoteMediaStream: null,
    };
    registerGlobals();
  }

  async componentDidMount() {
    let cameraCount = 0;

    try {
      const devices = await mediaDevices.enumerateDevices();

      devices.map(device => {
        if (device.kind != 'videoinput') {
          return;
        }

        cameraCount = cameraCount + 1;
      });

      let mediaConstraints = {
        audio: true,
        video: {
          frameRate: 30,
          facingMode: 'user',
        },
      };

      const mediaStream = await mediaDevices.getUserMedia(mediaConstraints);

      let videoTrack = await mediaStream.getVideoTracks()[0];
      videoTrack.enabled = false;

      this.setState({localMediaStream: mediaStream});

      let peerConnection = new RTCPeerConnection({
        iceServers: [
          {
            urls: CONFIG.SERVER_URL + 'peerjs',
          },
        ],
      });

      peerConnection.addEventListener('connectionstatechange', event => {});
      peerConnection.addEventListener('icecandidate', event => {});
      peerConnection.addEventListener('icecandidateerror', event => {});
      peerConnection.addEventListener('iceconnectionstatechange', event => {});
      peerConnection.addEventListener('icegatheringstatechange', event => {});
      peerConnection.addEventListener('negotiationneeded', event => {});
      peerConnection.addEventListener('signalingstatechange', event => {});
      peerConnection.addEventListener('track', event => {
        // Grab the remote track from the connected participant.
        let remoteMediaStream = remoteMediaStream || new MediaStream();
        remoteMediaStream.addTrack(event.track, remoteMediaStream);
        this.setState({remoteMediaStream});
      });

      // Add our stream to the peer connection.
      this.state.localMediaStream
        .getTracks()
        .forEach(track =>
          peerConnection.addTrack(track, this.state.localMediaStream),
        );

      this.setState({loading: false});
    } catch (err) {
      // Handle Error
    }
  }

  componentWillUnmount() {
    this.state.localMediaStream.getTracks().forEach(track => track.stop());

    this.setState({localMediaStream: null});
  }

  render() {
    return this.state.loading ? (
      <View style={defaultStyles.loaderContainer}>
        <ActivityIndicator color={'white'} />
        <Text style={defaultStyles.loaderText}>Connecting...</Text>
      </View>
    ) : (
      <View style={defaultStyles.flexContainer}>
        <RTCView />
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

const styles = StyleSheet.create({});
