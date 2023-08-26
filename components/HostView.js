import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Text,
  TouchableOpacity,
} from 'react-native';
import RoomVideoBox from '../components/RoomVideoBox';
import {isHost} from '../utility';

const HostView = props => {
  const [participants, setParticipants] = React.useState([]);
  const [mutedParticipants, setMutedParticipants] = React.useState([]);
  const [speakingParticipants, setSpeakingParticipants] = React.useState([]);
  const [hosts, setHosts] = React.useState([]);
  const [speakingHosts, setSpeakingHosts] = React.useState([]);
  const [mutedHosts, setMutedHosts] = React.useState([]);
  let timeOut = React.useRef(null);

  React.useEffect(() => {
    const tempParticipants = [];
    const tempSpeakingParticipants = [];
    const tempMutedParticipants = [];
    const tempHosts = [];
    const tempSpeakingHosts = [];
    const tempMutedHosts = [];
    props.subscribers.forEach((item, index) => {
      if (isHost(item.stream)) {
        if (tempHosts.length < 3) {
          tempHosts.push(item);
          tempSpeakingHosts.push(props.speakingUsers[index]);
          tempMutedHosts.push(props.mutedUsers[index]);
        }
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

    if (
      props.focusedParticipantIndex > -1 &&
      tempParticipants[props.focusedParticipantIndex]
    ) {
      tempHosts.splice(
        0,
        0,
        tempParticipants.splice(props.focusedParticipantIndex, 1)[0],
      );
      tempSpeakingHosts.splice(
        0,
        0,
        tempSpeakingParticipants.splice(props.focusedParticipantIndex, 1)[0],
      );
      tempMutedHosts.splice(
        0,
        0,
        tempMutedParticipants.splice(props.focusedParticipantIndex, 1)[0],
      );

      if (!isHost(tempHosts[1].stream)) {
        tempParticipants.push(tempHosts.splice(1, 1)[0]);
        tempSpeakingParticipants.push(tempSpeakingHosts.splice(1, 1)[0]);
        tempMutedParticipants.push(tempMutedHosts.splice(1, 1)[0]);
      } else if (tempHosts.length > 4) {
        tempHosts.splice(1, 1);
        tempSpeakingHosts.splice(1, 1);
        tempMutedHosts.splice(1, 1);
      }
      if (timeOut.current) {
        clearTimeout(timeOut.current);
        timeOut.current = null;
      }
      console.log(
        tempSpeakingHosts[0],
        tempMutedHosts[0],
        props.focusedParticipantIndex,
      );
      if (!tempSpeakingHosts[0] && tempMutedHosts[0]) {
        timeOut.current = setTimeout(() => {
          props.setFocusedParticipantIndex(-1);
        }, 30000);
      }
    }

    setHosts(tempHosts);
    setParticipants(tempParticipants);
    setSpeakingParticipants(tempSpeakingParticipants);
    setSpeakingHosts(tempSpeakingHosts);
    setMutedHosts(tempMutedHosts);
    setMutedParticipants(tempMutedParticipants);
  }, [
    props.focusedParticipantIndex,
    props.amISpeaking,
    props.mainStreamManager,
    props.mutedUsers,
    props.role,
    props.speakingUsers,
    props.subscribers,
    props,
  ]);

  const participantList = React.createRef();

  const moveToHostList = index => {
    // const tempHosts = [...hosts];
    // const tempSpeakingHosts = [...speakingHosts];
    // const tempMutedHosts = [...mutedHosts];
    // const tempParticipants = [...participants];
    // const tempSpeakingParticipants = [...speakingParticipants];
    // const tempMutedParticipants = [...mutedParticipants];
    if (participants[index]) {
      props.setFocusedParticipantIndex(index);
      // tempHosts.splice(0, 0, tempParticipants.splice(index, 1)[0]);
      // tempSpeakingHosts.splice(
      //   0,
      //   0,
      //   tempSpeakingParticipants.splice(index, 1)[0],
      // );
      // tempMutedHosts.splice(0, 0, tempMutedParticipants.splice(index, 1)[0]);

      // if (!isHost(tempHosts[1].stream)) {
      //   tempParticipants.push(tempHosts.splice(1, 1)[0]);
      //   tempSpeakingParticipants.push(tempSpeakingHosts.splice(1, 1)[0]);
      //   tempMutedParticipants.push(tempMutedHosts.splice(1, 1)[0]);
      // }
      // setHosts(tempHosts);
      // setSpeakingHosts(tempSpeakingHosts);
      // setMutedHosts(tempMutedHosts);
      // setParticipants(tempParticipants);
      // setSpeakingParticipants(tempSpeakingParticipants);
      // setMutedParticipants(tempMutedParticipants);
    }
  };

  return (
    <View style={{flex: 1, flexDirection: 'column'}}>
      {participants.length > 0 ? (
        <FlatList
          ref={participantList}
          horizontal={true}
          style={styles.subscribersList}
          data={[
            ...participants,
            participants.length === 7 ? {stream: 'next'} : undefined,
          ]}
          renderItem={({item, index}) =>
            index === 7 ? (
              <TouchableOpacity
                key={'participants-' + index}
                style={{
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 180,
                  height: '100%',
                }}
                onPress={() => props.getNextParticipantSet(participants)}>
                <Text>Next 7 Participants</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                key={'participants-' + index}
                onPress={() => moveToHostList(index)}>
                <RoomVideoBox
                  stream={item?.stream}
                  isSpeaking={speakingParticipants[index]}
                  isMuted={mutedParticipants[index]}
                  role={props.role}
                  style={{width: 180}}
                />
              </TouchableOpacity>
            )
          }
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
        key={`${hosts?.length}`}
        numColumns={hosts?.length > 2 ? 2 : 1}
        keyExtractor={item => item?.stream?.connection?.connectionId}
        renderItem={({item, index}) => (
          <RoomVideoBox
            key={'host-' + index}
            stream={item?.stream}
            isSpeaking={speakingHosts[index]}
            isMuted={mutedHosts[index]}
            muteUnmuteSubscriberMic={props.muteUnmuteSubscriberMic}
            role={props.role}
            isHost={true}
            displayConfirmationForReport={props.displayConfirmationForReport}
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
