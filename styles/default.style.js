import {StyleSheet, Dimensions} from 'react-native';
const {width, height} = Dimensions.get('window');

const defaultStyles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#000',
  },
  roomCard: {
    width: 124,
    borderRadius: 12,
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#9f9f9f',
    color: '#1e1e1e',
    height: 178,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandText: {
    fontSize: 36,
    color: '#5855D6',
    fontFamily: 'Unbounded-Medium',
    fontWeight: '500',
  },
  centerContainer: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#000',
    alignItems: 'center',
  },
  blueLine: {
    width: 48,
    height: 3,
    backgroundColor: '#5855D6',
  },
  listSeperator: {
    height: 0,
    width: 10,
  },
  loaderContainer: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  loaderText: {
    marginTop: 17,
    color: '#fff',
  },
});

export default defaultStyles;
