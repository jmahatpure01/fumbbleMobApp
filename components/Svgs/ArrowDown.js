import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = (color, width, height) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${
  width ? width : 11.314
}" height="${height ? height : 13.207}" viewBox="0 0 11.414 13.207">
  <path id="arrow-sm-down-svgrepo-com" d="M12,6V18m0,0L7,13m5,5,5-5" transform="translate(-6.293 -5.5)" fill="none" stroke="${
    color ? color : '#fff'
  }" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"/>
</svg>`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.width || '100%'}
    height={props.height || '100%'}
  />
);
