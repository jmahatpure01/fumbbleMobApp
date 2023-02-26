import {StyleSheet, Dimensions} from 'react-native';
const {width, height} = Dimensions.get('screen');

const defaultStyles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    flexDirection: 'column',
  },
  roomCard: {
    width: '50%',
    borderRadius: 12,
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#9f9f9f',
    color: '#1e1e1e',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default defaultStyles;
