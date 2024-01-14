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
import fp from 'fingerpose';

const thumbsDownGesture = new fp.GestureDescription('thumbs_down');
thumbsDownGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl);
thumbsDownGesture.addDirection(
  fp.Finger.Thumb,
  fp.FingerDirection.VerticalDown,
  1.0,
);
thumbsDownGesture.addDirection(
  fp.Finger.Thumb,
  fp.FingerDirection.DiagonalDownLeft,
  0.9,
);
thumbsDownGesture.addDirection(
  fp.Finger.Thumb,
  fp.FingerDirection.DiagonalDownRight,
  0.9,
);
// do this for all other fingers
for (let finger of [
  fp.Finger.Index,
  fp.Finger.Middle,
  fp.Finger.Ring,
  fp.Finger.Pinky,
]) {
  thumbsDownGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  thumbsDownGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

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

    const knownGestures = [
      fp.Gestures.VictoryGesture,
      fp.Gestures.ThumbsUpGesture,
      thumbsDownGesture,
    ];
    const GE = new fp.GestureEstimator(knownGestures);
    globalDispatch({gestureEstimator: GE});
    const createPoseDetector = async () => {
      await tf.ready();
      const localDetector = await handPoseDetection.createDetector(
        model,
        detectorConfig,
      );
      globalDispatch({handPoseDetector: localDetector});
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

      if (globalState?.handPoseDetector) {
        globalState.handPoseDetector
          .estimateHands(nextImageTensor)
          .then(hands => {
            if (hands.length && hands[0].score > 0.9) {
              const xArr = [];
              const yArr = [];

              const landmarks = [];
              hands[0].keypoints3D?.forEach(point => {
                landmarks.push([point.x, point.y, point.z]);
              });
              const est = globalState?.gestureEstimator.estimate(landmarks, 9);
              // console.log(est);
              if (est.gestures.length > 0) {
                // find gesture with highest match score
                let result = est.gestures.reduce((p, c) => {
                  return p.score > c.score ? p : c;
                });
                console.log(result);
                if (result.name === 'thumbs_up') {
                  // prevReel
                } else if (result.name === 'thumbs_down') {
                  // nextReel
                } else {
                  // pause
                }
              }
            }
          });
        tf.dispose([nextImageTensor]);
      }

      requestAnimationFrame(loop);
    };
    loop();
  };
  console.log('detector', Boolean(globalState?.handPoseDetector), tvMode);

  return (
    <View>
      <TensorCamera
        key={(
          Boolean(globalState?.handPoseDetector) && Boolean(tvMode)
        ).toString()}
        ref={camera}
        type={Camera.Constants.Type.front}
        style={{
          zIndex: 0,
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
        onCameraReady={() => console.log('expo camera ready')}
        autorender={false}
        autoFocus
        focusDepth={0.9}
      />
    </View>
  );
};
