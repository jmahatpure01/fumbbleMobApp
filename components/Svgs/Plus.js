import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = color => `<?xml version="1.0" encoding="utf-8"?>
<svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 7V17M7 12H17" stroke="${
  color ? color : 'white'
}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.style.width || '100%'}
    height={props.style.height || '100%'}
  />
);
