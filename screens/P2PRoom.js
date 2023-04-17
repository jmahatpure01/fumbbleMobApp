import React, {Component} from 'react';

import {Text, View} from 'react-native';
import defaultStyles from '../styles/default.style';
import ObscenityPolicy from '../components/TermsNCondition/ObscenityPolicy';
import FlippingCard from '../components/Cards/FlippingCard';
import ListCarousel from '../components/carousels/ListCarousel';
import BigCarousel from '../components/carousels/BigCarousel';

export default class P2PRoom extends Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <View style={defaultStyles.flexContainer}>
        <Text>P2P</Text>
        {/* <ObscenityPolicy /> */}
        {/* <FlippingCard /> */}
        {/* <ListCarousel /> */}
        <BigCarousel />
      </View>
    );
  }
}
