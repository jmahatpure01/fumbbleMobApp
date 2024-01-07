import React, {useEffect, useState} from 'react';
import {Dimensions, View} from 'react-native';
import {Camera, requestCameraPermissionsAsync} from 'expo-camera';
import * as handPoseDetection from '@tensorflow-models/hand-pose-detection';
import * as tf from '@tensorflow/tfjs';
import {cameraWithTensors} from '@tensorflow/tfjs-react-native';
import {GlobalDispatchContext, GlobalStateContext} from '../context';
const TensorCamera = cameraWithTensors(Camera);
const {width, height} = Dimensions.get('window');

export const HandGestureDetection = ({nextReel, prevReel}) => {
  const camera = React.createRef();
  const globalState = React.useContext(GlobalStateContext);
  const globalDispatch = React.useContext(GlobalDispatchContext);
  // const [detector, setDetector] = React.useState(null);
  const model = handPoseDetection.SupportedModels.MediaPipeHands;
  const detectorConfig = {
    runtime: 'tfjs', // 'mediapipe', // or 'tfjs',
    // solutionPath: require('@mediapipe/hands'),
    modelType: 'lite',
  };

  useEffect(() => {
    const requestPerm = async () => {
      const newCameraPermission = await requestCameraPermissionsAsync();
      // const newMicrophonePermission =
      //   await Camera.requestMicrophonePermission();
    };
    requestPerm();

    const createPoseDetector = async () => {
      await tf.ready();
      const localDetector = await handPoseDetection.createDetector(
        model,
        detectorConfig,
      );
      globalDispatch({handPoseDetector: localDetector, ...globalState});
      console.log('detector ready');
    };
    if (!globalState?.handPoseDetector) {
      createPoseDetector();
    }
  }, []);

  const handleCameraStream = (images, updatePreview, gl) => {
    console.log('camera ready');
    const loop = async () => {
      const nextImageTensor = images.next().value;

      if (globalState?.handPoseDetector && globalState?.tvMode) {
        globalState.handPoseDetector
          .estimateHands(nextImageTensor)
          .then(hands => {
            if (hands.length && hands[0].score > 0.8) {
              const xArr = [];
              const yArr = [];
              hands[0].keypoints?.forEach(point => {
                if (point.name.includes('tip')) {
                  console.log(point.name, point.x, point.y);
                  xArr.push(point.x);
                  yArr.push(point.y);
                }
              });

              if (
                (xArr[0] > xArr[1] &&
                  xArr[1] > xArr[2] &&
                  xArr[2] > xArr[3] &&
                  xArr[3] > xArr[4]) ||
                (xArr[0] < xArr[1] &&
                  xArr[1] < xArr[2] &&
                  xArr[2] < xArr[3] &&
                  xArr[3] < xArr[4])
              ) {
                // decreasing or increasing x
                console.log(yArr[0], Math.max(...yArr));
                if (yArr[0] === Math.max(...yArr)) {
                  // 0th(thumb) y is max
                  console.log('plain palm pose');
                  nextReel();
                }
              }
            }
            tf.dispose([nextImageTensor]);
          });
      }

      requestAnimationFrame(loop);
    };
    loop();
  };
  console.log(
    'detector',
    Boolean(globalState?.handPoseDetector),
    globalState?.tvMode,
  );
  return (
    <View>
      <TensorCamera
        ref={camera}
        type={Camera.Constants.Type.front}
        style={{
          zIndex: 2,
          width: width,
          height: height,
          opacity: 0,
          position: 'absolute',
        }}
        useCamera2Api
        // Tensor related props
        resizeHeight={200}
        resizeWidth={152}
        resizeDepth={3}
        onReady={handleCameraStream}
        autorender={false}
      />
    </View>
  );
};
