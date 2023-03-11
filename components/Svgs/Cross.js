import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = color => `
<svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.61663 1.3833L1.3833 9.61663M1.38331 1.3833L9.61663 9.61663" stroke="${
  color ? color : 'white'
}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.style.width || '100%'}
    height={props.style.height || '100%'}
  />
);
