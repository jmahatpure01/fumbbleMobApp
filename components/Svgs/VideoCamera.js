import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml =
  color => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="14" height="14" viewBox="0 0 210.928 180.795">
  <defs>
    <linearGradient id="linear-gradient" x1="0.876" y1="0.093" x2="0.061" y2="0.908" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#55b9d6"/>
      <stop offset="1" stop-color="#3e3bed"/>
    </linearGradient>
  </defs>
  <path id="video-camera-filled-svgrepo-com" d="M229.729,233.464l45.2-15.066v75.332l-45.2-15.066v22.6A7.533,7.533,0,0,1,222.2,308.8H71.533A7.533,7.533,0,0,1,64,301.262v-90.4a7.533,7.533,0,0,1,7.533-7.533H222.2a7.533,7.533,0,0,1,7.533,7.533Zm-135.6,45.2v15.066h90.4V278.663Zm45.2-113A37.666,37.666,0,1,1,177,203.332,37.666,37.666,0,0,1,139.331,165.666Zm15.066,0A22.607,22.607,0,1,0,177,143.051,22.607,22.607,0,0,0,154.4,165.666ZM79.066,173.2A30.14,30.14,0,1,1,109.2,203.346,30.14,30.14,0,0,1,79.066,173.2Zm15.066,0A15.066,15.066,0,1,0,109.2,158.133,15.066,15.066,0,0,0,94.133,173.2Z" transform="translate(-64 -128)" fill="url(#linear-gradient)"/>
</svg>`;

export default props => <SvgXml xml={xml(props.color)} />;
