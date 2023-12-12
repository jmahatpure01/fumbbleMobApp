import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = (color, width, height) => `

<svg xmlns="http://www.w3.org/2000/svg" width="${
  width ? width : 10.883
}" height="${height ? height : 13.706}" viewBox="0 0 10.883 13.706">
  <g id="share-svgrepo-com" transform="translate(-4.5 -2.5)">
    <path id="Path_17" data-name="Path 17" d="M13.647,5.824,10.824,3,8,5.824" transform="translate(-0.882)" fill="none" stroke="${
      color ? color : '#fff'
    }" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"/>
    <path id="Path_18" data-name="Path 18" d="M12,3v8.471" transform="translate(-2.059)" fill="none" stroke="${
      color ? color : '#fff'
    }" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"/>
    <path id="Path_19" data-name="Path 19" d="M14.883,13v3.53a2.118,2.118,0,0,1-2.118,2.118H7.118A2.118,2.118,0,0,1,5,16.53V13" transform="translate(0 -2.941)" fill="none" stroke="${
      color ? color : '#fff'
    }" stroke-linecap="round" stroke-width="1"/>
  </g>
</svg>`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.width || '100%'}
    height={props.height || '100%'}
  />
);
