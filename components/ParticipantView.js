import React from 'react';
import {View, StyleSheet, FlatList, Dimensions} from 'react-native';
import RoomVideoBox from '../components/RoomVideoBox';
const {height} = Dimensions.get('screen');

const ParticipantView = props => {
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
  const [speakingParticipants, setSpeakingParticipants] = React.useState([]);
  const [hosts, setHosts] = React.useState([]);
  const [speakingHosts, setSpeakingHosts] = React.useState([]);
  const [mutedHosts, setMutedHosts] = React.useState([]);
  React.useEffect(() => {
    const tempParticipants = [];
    const tempSpeakingParticipants = [];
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
      }
    });
    if (props.role !== 'SUBSCRIBER' && props.mainStreamManager) {
      tempHosts.push(props.mainStreamManager);
      tempSpeakingHosts.push(props.amISpeaking);
    }
    console.log(tempHosts);
    setHosts(tempHosts);
    // setParticipants(tempParticipants);
    // setSpeakingParticipants(tempSpeakingParticipants);
    setSpeakingHosts(tempSpeakingHosts);
    setMutedHosts(tempMutedHosts);
  }, [
    props.amISpeaking,
    props.mainStreamManager,
    props.mutedUsers,
    props.role,
    props.speakingUsers,
    props.subscribers,
  ]);

  return (
    <View style={{flex: 1}}>
      <FlatList
        data={hosts}
        numColumns={hosts?.length > 2 ? 2 : 1}
        keyExtractor={item => item?.stream?.connectionId}
        renderItem={({item, index}) => (
          <RoomVideoBox
            key={'subscriber-' + index}
            stream={item?.stream}
            isSpeaking={speakingHosts[index]}
            isMuted={mutedHosts[index]}
            role={props.role}
            style={{minHeight: hosts?.length === 2 ? height / 2 : height / 3}}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  subscribersContainer: {
    flexDirection: 'column',
    height: '100%',
    flexWrap: 'wrap',
    width: '100%',
  },
});
export default ParticipantView;
