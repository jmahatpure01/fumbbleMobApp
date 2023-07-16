import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
const {screenWidth, screenHeight} = Dimensions.get('screen');

const ObscenityPolicy = () => {
  const [showOverlay, setShowOverlay] = useState(true);
  return (
    <>
      {showOverlay && (
        <View style={styles.overlay}>
          <View style={styles.container}>
            <View>
              <Text style={styles.modalTxt}>
                1. Obscenity is strictly prohibited on this platform.
              </Text>
              <Text style={styles.modalTxt}>
                2. Any reported violations of the platform's terms of use will
                result in a permanent ban.
              </Text>
              <Text style={styles.modalTxt}>
                3. By signing up, you confirm that you are 18 years of age or
                older.
              </Text>
              <Text style={styles.modalTxt}>
                4. The platform is created with love and passion for helping
                people meet and connect with people from across the globe.
              </Text>
              <Text style={styles.modalTxt}>
                5. Users are expected to maintain a clean and appropriate
                environment on the platform.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.btnContainer}
              onPress={() => setShowOverlay(false)}>
              <Text style={styles.btnText}>Agree</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </>
  );
};

export default ObscenityPolicy;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    width: screenWidth,
    height: screenHeight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: 238,
    height: 335,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    padding: 25,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTxt: {
    fontFamily: 'WorkSans-Regular',
    fontSize: 11,
    marginBottom: 8,
  },
  btnContainer: {
    width: 125,
    height: 25,
    backgroundColor: '#5855D6',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 42,
  },
  btnText: {
    color: '#FFFFFF',
    fontFamily: 'Urbanist-Regular',
  },
});
