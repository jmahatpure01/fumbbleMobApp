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
  const tabComponentData1 = [
    {
      id: 1,
      imgSrc: require('../../assets/images/eventImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '203k',
      },
    },
    {
      id: 2,
      imgSrc: require('../../assets/images/eventImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '204k',
      },
    },
    {
      id: 3,
      imgSrc: require('../../assets/images/eventImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '205k',
      },
    },
    {
      id: 4,
      imgSrc: require('../../assets/images/eventImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '206k',
      },
    },
    {
      id: 5,
      imgSrc: require('../../assets/images/eventImg2.png'),
      description: {
        userName: '@userName',
        topic: 'Topic of the Live',
        date: '20 April 2023 11:00am',
        viewers: '203k',
      },
    },
  ];
  const tabComponentData2 = [
    {id: 1, source: require('../../assets/images/eventImg2.png')},
    {id: 2, source: require('../../assets/images/eventImg2.png')},
    {id: 3, source: require('../../assets/images/eventImg2.png')},
    {id: 4, source: require('../../assets/images/eventImg2.png')},
    {id: 5, source: require('../../assets/images/eventImg2.png')},
    {id: 6, source: require('../../assets/images/eventImg2.png')},
    {id: 7, source: require('../../assets/images/eventImg2.png')},
    {id: 8, source: require('../../assets/images/eventImg2.png')},
    {id: 9, source: require('../../assets/images/eventImg2.png')},
    {id: 10, source: require('../../assets/images/eventImg2.png')},
    {id: 11, source: require('../../assets/images/eventImg2.png')},
    {id: 12, source: require('../../assets/images/eventImg2.png')},
    {id: 13, source: require('../../assets/images/eventImg2.png')},
    {id: 14, source: require('../../assets/images/eventImg2.png')},
    {id: 15, source: require('../../assets/images/eventImg2.png')},
    {id: 16, source: require('../../assets/images/eventImg2.png')},
  ];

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
                <Text style={{color: '#FFFFFF', fontFamily: 'Urbanist-Medium'}}>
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
