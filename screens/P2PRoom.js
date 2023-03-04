import React, {Component} from 'react';

import {Text, View} from 'react-native';
import defaultStyles from '../styles/default.style';

export default class P2PRoom extends Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <View style={defaultStyles.flexContainer}>
        <Text>P2P</Text>
      </View>
    );
  }
}
