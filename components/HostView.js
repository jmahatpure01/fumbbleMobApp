import React from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import RoomVideoBox from '../components/RoomVideoBox';
import {AutoScrollFlatList} from 'react-native-autoscroll-flatlist';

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
  const [speakingParticipants, setSpeakingParticipants] = React.useState([]);
  const [hosts, setHosts] = React.useState([]);
  const [speakingHosts, setSpeakingHosts] = React.useState([]);
  React.useEffect(() => {
    const tempParticipants = [];
    const tempSpeakingParticipants = [];
    const tempHosts = [];
    const tempSpeakingHosts = [];
    props.subscribers.forEach((item, index) => {
      if (isHost(item.stream)) {
        tempHosts.push(item);
        tempSpeakingHosts.push(props.speakingUsers[index]);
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
    setParticipants(tempParticipants);
    setSpeakingParticipants(tempSpeakingParticipants);
    setSpeakingHosts(tempSpeakingHosts);
  }, [
    props.amISpeaking,
    props.mainStreamManager,
    props.role,
    props.speakingUsers,
    props.subscribers,
  ]);

  return (
    <View style={{flexDirection: 'column'}}>
      <AutoScrollFlatList
        horizontal={true}
        style={{flex: 1}}
        data={participants}
        renderItem={({item, index}) => (
          <View key={'participants-' + index}>
            <RoomVideoBox
              stream={item.stream}
              isSpeaking={speakingParticipants[index]}
              role={props.role}
            />
          </View>
        )}
        keyExtractor={item => item.stream.connectionId}
      />
      <FlatList
        data={hosts}
        numColumns={2}
        keyExtractor={item => item?.stream?.connectionId}
        renderItem={({item, index}) => (
          <RoomVideoBox
            key={'subscriber-' + index}
            stream={item?.stream}
            isSpeaking={speakingHosts[index]}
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
});
export default HostView;
