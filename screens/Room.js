import React, {Component} from 'react';
import 'react-native-get-random-values';
import {OpenViduReactNativeAdapter, OpenVidu} from '../openvidu-adapter/lib';
import {
  PermissionsAndroid,
  Platform,
  StyleSheet,
  View,
  Dimensions,
  Text,
  ActivityIndicator,
  Image,
} from 'react-native';
import InCallManager from 'react-native-incall-manager';
import FloatingButtonBar from '../components/FloatingButtonBar';
import Button from '../components/Button';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Mic from '../components/Svgs/Mic';
import MicOff from '../components/Svgs/MicOff';
import Speaker from '../components/Svgs/Speaker';
import SpeakerOff from '../components/Svgs/SpeakerOff';
import Cross from '../components/Svgs/Cross';
import RNSoundLevel from 'react-native-sound-level';
import HostView from '../components/HostView';
import ParticipantView from '../components/ParticipantView';
import CONFIG from '../config';
const {width} = Dimensions.get('window');
import {debounce} from 'lodash';
import ConfirmationPopup from '../components/ConfirmationPopup';
import {getUuidFromStream} from '../utility';
import defaultStyles from '../styles/default.style';

export default class Room extends Component {
  constructor(props) {
    super(props);
    const ovReact = new OpenViduReactNativeAdapter();
    ovReact.initialize();

    this.state = {
      mySessionId: this.props.route.params.id,
      myUserName: 'Participant' + Math.floor(Math.random() * 100),
      session: undefined,
      mainStreamManager: undefined,
      subscribers: [],
      role: 'PUBLISHER',
      mirror: true,
      videoSource: undefined,
      video: true,
      audio: false,
      speaker: true,
      isReconnecting: false,
      connected: false,
      isHost: true,
      speakingUsers: [],
      amISpeaking: false,
      mutedUsers: [],
      focusedParticipantIndex: -1,
      isCoHost: false,
      token: null,
      isLive: false,
      showConfirmationMsg: false,
      yesBtnText: 'Yes',
      noBtnText: 'No',
      confirmationMsg: 'Do you want to end your live session now?',
      yesBtnMethod: () => {},
      noBtnMethod: () => this.setState({showConfirmationMsg: false}),
      capturedImage: '',
    };
  }

  async componentDidMount() {
    const token = await AsyncStorage.getItem('token');
    const username = await AsyncStorage.getItem('username');
    console.log(token, username);
    if (token && username) {
      const isHost = username === this.props.route.params.details.username;
      let isCoHost = false;
      if (!isHost) {
        const cohosts = this.props.route.params.details?.cohosts;
        for (let idx = 0; idx < cohosts?.length || 0; idx++) {
          if (cohosts[idx].user_id === token) {
            isCoHost = true;
          }
        }
      }
      this.setState({
        isHost,
        role: isHost ? 'MODERATOR' : this.props.route.params.role,
        myUserName: username,
        isCoHost,
        token,
      });
      this.joinSession(isHost ? 'MODERATOR' : this.props.route.params.role);
    }
  }

  componentWillUnmount() {
    this.leaveSession();
  }

  joinSession(role) {
    // --- 1) Get an OpenVidu object ---

    this.OV = new OpenVidu();
    this.OV.enableProdMode();

    // --- 2) Init a session ---

    this.setState(
      {
        session: this.OV.initSession(),
        role,
        isLive: false,
      },
      async () => {
        // --- 3) Specify the actions when events take place in the session ---

        const mySession = this.state.session;

        // On every new Stream received...
        mySession.on('streamCreated', async event => {
          // Subscribe to the Stream to receive it. Second parameter is undefined
          // so OpenVidu doesn't create an HTML video by its own
          try {
            const subscriber = await mySession.subscribeAsync(
              event.stream,
              undefined,
              {insertMode: 'APPEND'},
            );

            var subscribers = Array.from(this.state.subscribers);

            subscribers.push(subscriber);

            const speakingUsers = [...this.state.speakingUsers];
            speakingUsers.push(false);
            const mutedUsers = [...this.state.mutedUsers];
            mutedUsers.push(true);

            // Update the state with the new subscribers
            this.setState({
              subscribers: subscribers,
              speakingUsers,
              mutedUsers,
            });
          } catch (err) {
            console.log(err);
            console.log(err.stack);
          }
        });

        // On every Stream destroyed...
        mySession.on('streamDestroyed', event => {
          event.preventDefault();
          // Remove the stream from 'subscribers' array
          this.deleteSubscriber(event.stream);
        });

        // On every asynchronous exception...
        mySession.on('exception', exception => {
          console.warn(exception);
        });

        // On reconnection events
        mySession.on('reconnecting', () => {
          console.warn('Oops! Trying to reconnect to the session');
          this.setState({isReconnecting: true});
        });

        mySession.on('reconnected', () => {
          console.log('Hurray! You successfully reconnected to the session');
          setTimeout(() => {
            // Force re-render view updating state avoiding frozen streams
            this.setState({isReconnecting: false});
          }, 2000);
        });

        mySession.on('sessionDisconnected', event => {
          if (event.reason === 'networkDisconnect') {
            console.warn('Dang-it... You lost your connection to the session');
            this.leaveSession();
          } else {
            // Disconnected from the session for other reason than a network drop
          }
        });

        try {
          // --- 4) Connect to the session with a valid user token ---
          // Get a token from the OpenVidu deployment
          const token = await this.getToken();
          if (!token) {
            return;
          }
          // First param is the token got from the OpenVidu deployment. Second param can be retrieved by every user on event
          // 'streamCreated' (property Stream.connection.data), and will be appended to DOM as the user's nickname
          await mySession.connect(token.token, {
            clientData: this.state.myUserName,
            isHost: this.state.isHost || this.state.isCoHost,
            uuid: this.state.token,
          });

          if (Platform.OS === 'android') {
            await this.checkAndroidPermissions();
          }

          // --- 5) Get your own camera stream ---
          if (this.state.role !== 'SUBSCRIBER') {
            // Init a publisher passing undefined as targetElement (we don't want OpenVidu to insert a video
            // element: we will manage it on our own) and with the desired properties
            await this.publishVideo(mySession, token.isLive);
          }
          InCallManager.start({media: 'video'});
          mySession.on('signal:speaking', event => {
            let speakingUsers = [];
            if (
              this.state.speakingUsers?.length !== this.state.subscribers.length
            ) {
              for (let idx = 0; idx < this.state.subscribers.length; idx++) {
                speakingUsers.push(false);
              }
            } else {
              speakingUsers = [...this.state.speakingUsers];
            }
            const userIndex = this.state.subscribers.findIndex(
              user =>
                user.stream.connection.connectionId === event.from.connectionId,
            );
            if (userIndex > -1) {
              speakingUsers[userIndex] = event.data === 'isSpeaking';
              this.setState({speakingUsers});
            }
          });
          mySession.on('signal:micState', event => {
            let mutedUsers = [];
            if (
              this.state.mutedUsers?.length !== this.state.subscribers.length
            ) {
              for (let idx = 0; idx < this.state.subscribers.length; idx++) {
                mutedUsers.push();
              }
            } else {
              mutedUsers = [...this.state.mutedUsers];
            }
            const userIndex = this.state.subscribers.findIndex(
              user =>
                user.stream.connection.connectionId === event.from.connectionId,
            );
            if (userIndex > -1) {
              mutedUsers[userIndex] = event.data === 'false';
              this.setState({mutedUsers});
            }
          });
          mySession.on('signal:changeMicState', event => {
            this.muteUnmuteMic();
          });
          mySession.on('signal:videoPublish', event => {
            this.publishVideo(mySession, event.data === 'true');
          });
          this.setState({connected: true});
        } catch (error) {
          console.log(error);
          console.log(
            'There was an error connecting to the session:',
            error.code,
            error.message,
          );
        }
      },
    );
  }

  async publishVideo(mySession, publish) {
    const publisher = await this.OV.initPublisherAsync(undefined, {
      audioSource: undefined, // The source of audio. If undefined default microphone
      videoSource: undefined, // The source of video. If undefined default webcam
      publishAudio: this.state.audio, // Whether you want to start publishing with your audio unmuted or not
      publishVideo: this.state.video, // Whether you want to start publishing with your video enabled or not
      resolution: '640x480', // The resolution of your video
      frameRate: 30, // The frame rate of your video
      insertMode: 'APPEND', // How the video is inserted in the target element 'video-container'
    });

    if (this.state.isHost || this.state.isCoHost || publish) {
      // Set the main video in the page to display our webcam and store our Publisher
      this.setState(
        {
          mainStreamManager: publisher,
          videoSource: !publisher.properties.videoSource
            ? '1'
            : publisher.properties.videoSource, // 0: back camera | 1: user camera |
          isLive: true,
        },
        () => {
          mySession.publish(publisher);
        },
      );
    } else if (this.state.isLive) {
      this.setState(
        {
          mainStreamManager: undefined,
          videoSource: undefined, // 0: back camera | 1: user camera |
          isLive: false,
        },
        () => {
          mySession.unpublish(publisher);
        },
      );
    } else {
      this.setState({
        mainStreamManager: publisher,
        videoSource: !publisher.properties.videoSource
          ? '1'
          : publisher.properties.videoSource, // 0: back camera | 1: user camera |
        isLive: false,
      });
    }

    publisher.on('streamPropertyChanged', evt => {
      if (evt.changedProperty === 'audioActive') {
        mySession.signal({
          data: `${evt.newValue}`,
          to: [],
          type: 'micState',
        });
      }
    });
    if (this.state.audio) {
      RNSoundLevel.start();
      RNSoundLevel.onNewFrame = this.soundLevelListener;
    }
  }

  getNextParticipantSet = async oldParticipants => {
    oldParticipants?.forEach(item => {
      this.state.session.signal({
        data: 'false',
        to: [item.stream.connection],
        type: 'videoPublish',
      });
    });
    const response = await fetch(
      CONFIG.SERVER_URL +
        'api/get-random-connections/' +
        this.state.mySessionId,
      {
        method: 'GET',
      },
    );
    if (response.ok) {
      const json = await response.json();
      json.connections?.forEach(conn => {
        this.state.session.signal({
          data: 'true',
          to: [conn],
          type: 'videoPublish',
        });
      });
    }
  };

  soundLevelListener = data => {
    // see "Returned data" section below
    debounce(() => {
      if (data.value > -120) {
        this.state.session.signal({
          data: 'isSpeaking', // Any string (optional)
          to: [], // Array of Connection objects (optional. Broadcast to everyone if empty)
          type: 'speaking', // The type of message (optional)
        });
        this.setState({amISpeaking: true});
      } else {
        this.state.session.signal({
          data: 'isNotSpeaking', // Any string (optional)
          to: [], // Array of Connection objects (optional. Broadcast to everyone if empty)
          type: 'speaking', // The type of message (optional)
        });
        this.setState({amISpeaking: false});
      }
    }, 500)();
  };

  setFocusedParticipantIndex = index => {
    this.setState({focusedParticipantIndex: index});
  };

  broadCastFocusedParticipant = participant => {
    this.state.session.signal({
      data: participant.stream.connection,
      to: [],
      type: 'focusedParticipant',
    });
  };

  deleteSubscriber(stream) {
    var subscribers = Array.from(this.state.subscribers);
    const index = subscribers.indexOf(stream.streamManager, 0);
    if (index > -1) {
      subscribers.splice(index, 1);
      this.setState({
        subscribers: subscribers,
      });
    }
  }

  leaveSession = () => {
    // --- 7) Leave the session by calling 'disconnect' method over the Session object ---
    try {
      if (RNSoundLevel?.onNewFrame === this.soundLevelListener) {
        RNSoundLevel.stop();
      }
    } catch (err) {
      console.log(err);
    }
    const mySession = this.state.session;

    if (mySession) {
      mySession.disconnect();
    }
    InCallManager.stop();

    if (this.state.isHost) {
      fetch(CONFIG.SERVER_URL + 'api/close-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId: this.state.mySessionId,
        }),
      }).then(response => {
        console.log('close-session', response);
      });
    }

    // Empty all properties...
    setTimeout(() => {
      this.OV = null;
      this.setState({
        session: undefined,
        subscribers: [],
        mainStreamManager: undefined,
        publisher: undefined,
        connected: false,
      });
    });
    this.props.navigation.goBack();
  };

  toggleCamera() {
    /**
     * _switchCamera() Method provided by react-native-webrtc:
     * This function allows to switch the front / back cameras in a video track on the fly, without the need for adding / removing tracks or renegotiating
     */

    const camera = this.state.mainStreamManager.stream
      .getMediaStream()
      .getVideoTracks()[0];
    if (camera) {
      camera._switchCamera();
      this.setState({mirror: !this.state.mirror});
    }

    /**
     * Traditional way:
     * Renegotiating stream and init new publisher to change the camera
     */
    /*
		this.OV.getDevices().then(devices => {
			console.log("DEVICES => ", devices);
			let device = devices.filter(device => device.kind === 'videoinput' && device.deviceId !== this.state.videoSource)[0]
			const properties = {
				audioSource: undefined,
				videoSource: device.deviceId,
				publishAudio: true,
				publishVideo: true,
				resolution: '640x480',
				frameRate: 30,
				insertMode: 'APPEND',
			}
			let publisher = this.OV.initPublisher(undefined, properties);
			this.state.session.unpublish(this.state.mainStreamManager);
			this.setState({
				videoSource : device.deviceId,
				mainStreamManager: publisher,
				mirror: !this.state.mirror
			});
			this.state.session.publish(publisher);
		});
		*/
  }

  muteUnmuteMic() {
    if (this.state.audio) {
      RNSoundLevel.stop();
      this.state.session.signal({
        data: 'isNotSpeaking', // Any string (optional)
        to: [], // Array of Connection objects (optional. Broadcast to everyone if empty)
        type: 'speaking', // The type of message (optional)
      });
    } else {
      RNSoundLevel.start();
      RNSoundLevel.onNewFrame = this.soundLevelListener;
    }
    this.state.mainStreamManager?.publishAudio(!this.state.audio);
    this.setState({audio: !this.state.audio, amISpeaking: !this.state.audio});
    console.log('muteUnmuteMic', this.state.mainStreamManager);
  }

  muteUnmuteSubscriberMic = connection => {
    if (this.state.role === 'MODERATOR' && connection) {
      this.state.session.signal({
        data: '',
        to: [connection],
        type: 'changeMicState',
      });
    }
  };

  muteUnmuteCamera() {
    this.state.mainStreamManager?.publishVideo(!this.state.video);
    this.setState({video: !this.state.video});
  }

  muteUnmuteSpeaker() {
    InCallManager.setForceSpeakerphoneOn(!this.state.speaker);
    this.setState({speaker: !this.state.speaker});
  }

  async getToken() {
    let sessionId = this.state.mySessionId;
    if (this.state.role === 'MODERATOR') {
      sessionId = await this.createSession(this.state.mySessionId);
    }
    return this.createToken(sessionId);
  }

  async createSession(sessionId) {
    const response = await fetch(CONFIG.SERVER_URL + 'api/sessions', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({customSessionId: sessionId}),
    });
    return await response.text(); // The sessionId
  }

  async createToken(sessionId) {
    const response = await fetch(
      CONFIG.SERVER_URL + 'api/sessions/' + sessionId + '/connections',
      {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          uuid: this.state.token,
          role: this.state.role,
          is_host: this.state.isHost || this.state.isCoHost,
        }),
      },
    );
    if (!response.ok) {
      setTimeout(() => this.joinSession(this.state.role), 1500);
      return;
    }
    return response.json(); // The token
  }

  async checkAndroidPermissions() {
    try {
      const camera = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'Fumbble needs access to your camera',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      const audio = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Audio Permission',
          message: 'Fumbble needs access to your microphone',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      // const storage = await PermissionsAndroid.request(
      //   PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      //   {
      //     title: 'STORAGE',
      //     message: 'OpenVidu  needs access to your storage ',
      //     buttonNeutral: 'Ask Me Later',
      //     buttonNegative: 'Cancel',
      //     buttonPositive: 'OK',
      //   },
      // );
      if (camera === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You can use the camera');
      } else {
        console.log('Camera permission denied');
      }
      if (audio === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You can use the audio');
      } else {
        console.log('audio permission denied');
      }
      // if (storage === PermissionsAndroid.RESULTS.GRANTED) {
      //   console.log('You can use the storage');
      // } else {
      //   console.log('storage permission denied');
      // }
    } catch (err) {
      console.warn(err);
    }
  }

  switchConnection() {
    const mySession = this.state.session;

    if (mySession) {
      mySession.disconnect();
    }

    // Empty all properties...
    setTimeout(() => {
      this.OV = null;
      this.setState(
        {
          session: undefined,
          subscribers: [],
          mainStreamManager: undefined,
          publisher: undefined,
          connected: false,
        },
        () => {
          this.joinSession(
            this.state.role === 'PUBLISHER' ? 'SUBSCRIBER' : 'PUBLISHER',
          );
        },
      );
    });
  }

  reportUser = user => {
    const uuid = getUuidFromStream(user);
    const data = new FormData();
    data.append('participantId', uuid);
    this.state.session?.forceDisconnect(user);
    fetch(CONFIG.SERVER_URL + 'report', {
      method: 'POST',
      headers: {
        authorization: this.state.token,
      },
      body: data,
    });
  };

  displayConfirmationForReport = user => {
    this.setState({
      showConfirmationMsg: true,
      confirmationMsg: 'Do you really want to report the user?',
      yesBtnMethod: () => this.reportUser(user),
    });
  };

  render() {
    return this.state.connected ? (
      <View style={styles.container}>
        {this.state.isHost ? (
          <HostView
            subscribers={this.state.subscribers}
            speakingUsers={this.state.speakingUsers}
            mutedUsers={this.state.mutedUsers}
            amISpeaking={this.state.amISpeaking}
            mainStreamManager={this.state.mainStreamManager}
            role={this.state.role}
            muteUnmuteSubscriberMic={this.muteUnmuteSubscriberMic}
            focusedParticipantIndex={this.state.focusedParticipantIndex}
            setFocusedParticipantIndex={this.setFocusedParticipantIndex}
            getNextParticipantSet={this.getNextParticipantSet}
            displayConfirmationForReport={this.displayConfirmationForReport}
          />
        ) : (
          <ParticipantView
            subscribers={this.state.subscribers}
            speakingUsers={this.state.speakingUsers}
            mutedUsers={this.state.mutedUsers}
            amISpeaking={this.state.amISpeaking}
            mainStreamManager={this.state.mainStreamManager}
            role={this.state.role}
            muteUnmuteSubscriberMic={this.muteUnmuteSubscriberMic}
          />
        )}
        <FloatingButtonBar
          style={{backgroundColor: '#000'}}
          swipableWidth={'95%'}>
          {this.state.isHost || this.state.isCoHost ? (
            <Button
              text="Pause"
              style={styles.pauseBtn}
              onPress={() => this.muteUnmuteCamera()}
            />
          ) : (
            <View style={styles.btnRow}>
              <Button
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  backgroundColor:
                    this.state.role === 'SUBSCRIBER' ? '#5855D6' : '#fff',
                  width: this.state.role === 'SUBSCRIBER' ? '45%' : '55%',
                  borderTopRightRadius:
                    this.state.role === 'SUBSCRIBER' ? 19 : 0,
                  borderBottomRightRadius:
                    this.state.role === 'SUBSCRIBER' ? 19 : 0,
                  zIndex: this.state.role === 'SUBSCRIBER' ? 2 : 1,
                }}
                // eslint-disable-next-line react-native/no-inline-styles
                textStyle={{
                  color: this.state.role === 'SUBSCRIBER' ? '#FFF' : '#000',
                }}
                text="View"
                onPress={() => this.switchConnection()}
              />
              <Button
                // eslint-disable-next-line react-native/no-inline-styles
                style={{
                  backgroundColor:
                    this.state.role === 'SUBSCRIBER' ? '#fff' : '#5855D6',
                  width: this.state.role === 'SUBSCRIBER' ? '55%' : '45%',
                  marginLeft: -10,
                  borderTopLeftRadius:
                    this.state.role === 'SUBSCRIBER' ? 0 : 19,
                  borderBottomLeftRadius:
                    this.state.role === 'SUBSCRIBER' ? 0 : 19,
                  zIndex: this.state.role === 'SUBSCRIBER' ? 1 : 2,
                }}
                // eslint-disable-next-line react-native/no-inline-styles
                textStyle={{
                  color: this.state.role === 'SUBSCRIBER' ? '#000' : '#FFF',
                }}
                text="Interact"
                onPress={() => this.switchConnection()}
              />
            </View>
          )}
          {this.state.isHost || this.state.isCoHost || this.state.isLive ? (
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
          ) : !this.state.isLive && this.state.role !== 'SUBSCRIBER' ? (
            <Button style={styles.micBtn}>
              <ActivityIndicator color={'white'} />
            </Button>
          ) : (
            <Button
              style={[
                styles.micBtn,
                !this.state.speaker ? styles.disabledBtn : null,
              ]}
              onPress={() => this.muteUnmuteSpeaker()}>
              {this.state.speaker ? (
                <Speaker style={styles.speakerImage} color="white" />
              ) : (
                <SpeakerOff style={styles.speakerImage} color="white" />
              )}
            </Button>
          )}
          <Button
            style={[
              styles.redBtn,
              this.state.role === 'SUBSCRIBER' ? styles.disabledBtn : null,
            ]}
            onPress={() =>
              this.setState({
                showConfirmationMsg: true,
                confirmationMsg: 'Do you want to end your live session now?',
                yesBtnMethod: this.leaveSession,
              })
            }>
            <Cross style={styles.crossImage} color="white" />
          </Button>
        </FloatingButtonBar>
        {this.state.showConfirmationMsg ? (
          <ConfirmationPopup
            yesBtn={this.state.yesBtnText}
            noBtn={this.state.noBtnText}
            msg={this.state.confirmationMsg}
            yesBtnMethod={this.state.yesBtnMethod}
            noBtnMethod={this.state.noBtnMethod}
          />
        ) : (
          <></>
        )}
      </View>
    ) : (
      <View style={defaultStyles.loaderContainer}>
        <ActivityIndicator color={'white'} />
        <Text style={defaultStyles.loaderText}>Connecting...</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  selfView: {
    width: '50%',
    height: '50%',
  },
  remoteView: {
    width: width / 2,
    height: 213,
  },
  button: {
    padding: 10,
  },
  img: {
    height: '60%',
    maxWidth: '90%',
    resizeMode: 'stretch',
  },
  redBtn: {
    backgroundColor: '#C42E2E',
    width: 27,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crossImage: {
    width: 12,
    height: 12,
  },
  micImage: {
    height: 15,
    width: 12,
  },
  micBtn: {
    width: 27,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseBtn: {width: '60%'},
  disabledBtn: {
    backgroundColor: '#333',
  },
  speakerImage: {
    height: 13.8,
    width: 15,
  },
  btnRow: {
    flexDirection: 'row',
    width: '60%',
  },
});
