import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = (color, height, width) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${width ? width : 20}" height="${
  height ? height : 20
}" viewBox="0 0 13 13.203">
  <path id="tv-alt-svgrepo-com" d="M5.667,15,9,12.333,12.333,15M6.2,12.333h5.6a4.969,4.969,0,0,0,2.108-.218,2,2,0,0,0,.874-.874A4.969,4.969,0,0,0,15,9.133V6.2a4.968,4.968,0,0,0-.218-2.108,2,2,0,0,0-.874-.874A4.969,4.969,0,0,0,11.8,3H6.2a4.969,4.969,0,0,0-2.108.218,2,2,0,0,0-.874.874A4.969,4.969,0,0,0,3,6.2V9.133a4.969,4.969,0,0,0,.218,2.108,2,2,0,0,0,.874.874A4.968,4.968,0,0,0,6.2,12.333Z" transform="translate(-2.5 -2.5)" fill="none" stroke="${
    color ? color : 'white'
  }" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"/>
</svg>`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.width || '100%'}
    height={props.height || '100%'}
  />
);
