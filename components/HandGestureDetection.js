import React, {useEffect, useState} from 'react';
import {Dimensions, View} from 'react-native';
import {Camera, requestCameraPermissionsAsync} from 'expo-camera';
import * as handPoseDetection from '@tensorflow-models/hand-pose-detection';
import * as tf from '@tensorflow/tfjs';
import {cameraWithTensors} from '@tensorflow/tfjs-react-native';
import {GlobalDispatchContext, GlobalStateContext} from '../context';
const TensorCamera = cameraWithTensors(Camera);
const {width, height} = Dimensions.get('window');
import debounce from 'lodash/debounce';

export const HandGestureDetection = ({nextReel, prevReel, tvMode}) => {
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

  const handleCameraStream = React.useCallback(
    (images, updatePreview, gl) => {
      console.log('camera ready');
      const loop = async () => {
        const nextImageTensor = images.next().value;

        if (globalState?.handPoseDetector) {
          globalState.handPoseDetector
            .estimateHands(nextImageTensor)
            .then(hands => {
              // debounce(() => {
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
                    // pause
                  }
                } else if (
                  yArr[1] + yArr[2] < yArr[3] + yArr[4] ||
                  yArr[1] + yArr[2] > yArr[3] + yArr[4]
                ) {
                  // 2 fingers sign
                  console.log('2 finger sign');
                  // nextReel
                } else if (yArr[1] === Math.min(...yArr)) {
                  // index finger pointing
                  console.log('index finger sign');
                  // prevReel
                }
              }
              // }, 500)();
              tf.dispose([nextImageTensor]);
            });
        }

        requestAnimationFrame(loop);
      };
      loop();
    },
    [tvMode, globalState?.handPoseDetector],
  );
  console.log('detector', Boolean(globalState?.handPoseDetector), tvMode);
  return (
    <View>
      {tvMode ? (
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
          autoFocus
          focusDepth={0.9}
        />
      ) : null}
    </View>
  );
};
