import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Text,
} from 'react-native';
import RoomVideoBox from '../components/RoomVideoBox';
// import {AutoScrollFlatList} from 'react-native-autoscroll-flatlist';

const HostView = props => {
  const isHost = stream => {
    try {
      if (
        stream.connection &&
        JSON.parse(stream.connection.data) &&
        'isHost' in JSON.parse(stream.connection.data)
      ) {
        return JSON.parse(stream.connection.data).isHost;
      }
    } catch (error) {}
    return false;
  };

  const [participants, setParticipants] = React.useState([]);
  const [mutedParticipants, setMutedParticipants] = React.useState([]);
  const [speakingParticipants, setSpeakingParticipants] = React.useState([]);
  const [hosts, setHosts] = React.useState([]);
  const [speakingHosts, setSpeakingHosts] = React.useState([]);
  const [mutedHosts, setMutedHosts] = React.useState([]);

  React.useEffect(() => {
    const tempParticipants = [];
    const tempSpeakingParticipants = [];
    const tempMutedParticipants = [];
    const tempHosts = [];
    const tempSpeakingHosts = [];
    const tempMutedHosts = [];
    props.subscribers.forEach((item, index) => {
      if (isHost(item.stream)) {
        tempHosts.push(item);
        tempSpeakingHosts.push(props.speakingUsers[index]);
        tempMutedHosts.push(props.mutedUsers[index]);
      } else {
        tempParticipants.push(item);
        tempSpeakingParticipants.push(props.speakingUsers[index]);
        tempMutedParticipants.push(props.mutedUsers[index]);
      }
    });
    if (props.role !== 'SUBSCRIBER' && props.mainStreamManager) {
      tempHosts.push(props.mainStreamManager);
      tempSpeakingHosts.push(props.amISpeaking);
    }
    setHosts(tempHosts);
    setParticipants(tempParticipants);
    setSpeakingParticipants(tempSpeakingParticipants);
    setSpeakingHosts(tempSpeakingHosts);
    setMutedHosts(tempMutedHosts);
    setMutedParticipants(tempMutedParticipants);
  }, [
    props.amISpeaking,
    props.mainStreamManager,
    props.mutedUsers,
    props.role,
    props.speakingUsers,
    props.subscribers,
  ]);

  const participantList = React.createRef();

  return (
    <View style={{flex: 1, flexDirection: 'column'}}>
      {participants.length > 0 ? (
        <FlatList
          ref={participantList}
          horizontal={true}
          style={styles.subscribersList}
          data={participants}
          renderItem={({item, index}) => (
            <View key={'participants-' + index}>
              <RoomVideoBox
                stream={item?.stream}
                isSpeaking={speakingParticipants[index]}
                isMuted={mutedParticipants[index]}
                role={props.role}
                style={{width: 180}}
              />
            </View>
          )}
          keyExtractor={item => item?.stream?.connection?.connectionId}
        />
      ) : (
        <View style={styles.loaderContainer}>
          <ActivityIndicator color={'white'} />
          <Text style={styles.loaderText}>Waiting for participants</Text>
        </View>
      )}
      <FlatList
        style={{flex: 1}}
        data={hosts}
        numColumns={hosts?.length > 2 ? 2 : 1}
        keyExtractor={item => item?.stream?.connectionId}
        renderItem={({item, index}) => (
          <RoomVideoBox
            key={'host-' + index}
            stream={item?.stream}
            isSpeaking={speakingHosts[index]}
            isMuted={mutedHosts[index]}
            muteUnmuteSubscriberMic={props.muteUnmuteSubscriberMic}
            role={props.role}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  subscribersContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 2,
    flexDirection: 'row',
    height: 'auto',
    flexWrap: 'wrap',
    width: '100%',
  },
  loaderContainer: {
    flex: 1,
    minHeight: '33%',
    maxHeight: '33%',
    minWidth: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  loaderText: {
    marginTop: 17,
    color: '#fff',
  },
  subscribersList: {
    flex: 1,
    minHeight: '33%',
    maxHeight: '33%',
  },
});
export default HostView;
