import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = (color, width, height) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${
  width ? width : 16.356
}" height="${height ? height : 12.988}" viewBox="0 0 16.356 12.988">
  <g id="Group_18" data-name="Group 18" transform="translate(-54.322 -574.006)">
    <path id="unlimited-svgrepo-com" d="M8.275,8.885A3.433,3.433,0,0,0,5.482,7.45a3.492,3.492,0,1,0,0,6.983,3.7,3.7,0,0,0,3.169-1.8l1.021-1.7,1.013-1.7a3.7,3.7,0,0,1,3.169-1.8,3.492,3.492,0,1,1,0,6.983A3.455,3.455,0,0,1,11.061,13" transform="translate(52.832 567.056)" fill="none" stroke="${
      color ? color : '#fff'
    }" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"/>
    <path id="Path_14" data-name="Path 14" d="M0,0A14.542,14.542,0,0,0,5.443,1.288,15.283,15.283,0,0,0,10.975,0" transform="translate(57.012 585.206)" fill="none" stroke="${
      color ? color : '#fff'
    }" stroke-width="1"/>
  </g>
</svg>`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.width || '100%'}
    height={props.height || '100%'}
  />
);
