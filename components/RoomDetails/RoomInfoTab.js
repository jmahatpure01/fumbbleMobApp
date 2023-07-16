import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import RoomTabComp from './RoomTabComp';
import RoomsList from './RoomsList';
import FloatingButtonBar from '../FloatingButtonBar';
import RectangularButtons from '../BottomTab/components/RectangularButtons';
const screenWidth = Dimensions.get('screen').width;

const RoomInfoTab = ({data, loadNextPage}) => {
  const tabData = [
    {
      id: 1,
      tabTitle: 'Rooms',
      component: (
        <RoomsList
          tabCompData={data.rooms}
          loadNextPage={loadNextPage}
          isRoomSubscribed={true}
        />
      ),
    },
    {
      id: 2,
      tabTitle: 'Roomies',
      component: <RoomTabComp tabCompData={data.roomies} />,
    },
  ];

  const [tabId, setTabId] = useState(tabData[0].id);
  const [activeTab, setActiveTab] = useState(false);

  const handleTab = id => {
    setTabId(id);
    setActiveTab(true);
  };

  return (
    <View style={[styles.container]}>
      <View style={{flexDirection: 'row'}}>
        {tabData.map(items => {
          return (
            <Pressable
              key={items.id}
              onPress={() => setTabId(items.id)}
              // onPress={() => handleTab(items.id)}
              style={[
                styles.tabPane,
                {width: screenWidth / tabData.length},
                items.id === tabId
                  ? {backgroundColor: '#000000'}
                  : {backgroundColor: '#333333'},
                // items.id === tabId ? styles.activeTab : styles.inactiveTab,
              ]}>
              <View
                style={[
                  {
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                  },
                  items.id === tabId ? styles.activeTab : styles.inactiveTab,
                ]}>
                <Text
                  style={{
                    color: '#FFFFFF',
                    fontFamily: 'WorkSans-Regular',
                    fontSize: 12,
                  }}>
                  {items?.tabTitle}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      {tabData.map(items => {
        return (
          items.id === tabId && (
            <View
              key={items.id}
              style={{
                width: screenWidth,
                backgroundColor: '#333333',
                height: '100%',
                // paddingTop: 20,
              }}>
              {items.component}
            </View>
          )
        );
      })}
      {/* <FloatingButtonBar>
        <View style={styles.floatingbarContainer}>
        <RectangularButtons btnTitle='Edit Profile' customStyles='regular' btnBackground='activeWhite'/>
        <RectangularButtons btnTitle='More' customStyles='regular' btnBackground='active'/>
        </View>
      </FloatingButtonBar> */}
    </View>
  );
};

export default RoomInfoTab;

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    height: '100%',
    flex: 1,
  },
  tabPane: {
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#333333',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  inactiveTab: {
    backgroundColor: '#000000',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  floatingbarContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
