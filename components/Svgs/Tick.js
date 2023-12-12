import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = (color, width, height) => `
<svg xmlns="http://www.w3.org/2000/svg" width=${
  width ? width : 16.121
} height=${height ? height : 10.81} viewBox="0 0 16.121 10.81">
  <path id="tick-svgrepo-com" d="M5.5,12.5,10.167,17,19.5,8" transform="translate(-4.44 -6.94)" fill="none" stroke=${
    color ? color : '#fff'
  } stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
</svg>`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.width || '100%'}
    height={props.height || '100%'}
  />
);
