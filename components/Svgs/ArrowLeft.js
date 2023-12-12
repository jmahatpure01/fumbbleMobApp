import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = (color, width, height) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${
  width ? width : 13.536
}" height="${height ? height : 10.915}" viewBox="0 0 13.536 10.915">
  <path id="arrow-left-svgrepo-com" d="M4,10.4H15.725M4,10.4,8.4,6M4,10.4l4.4,4.4" transform="translate(16.475 15.854) rotate(180)" fill="none" stroke="${
    color ? color : 'white'
  }" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
</svg>
`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.width || '100%'}
    height={props.height || '100%'}
  />
);
