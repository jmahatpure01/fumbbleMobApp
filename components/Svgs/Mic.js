import * as React from 'react';
import {SvgXml} from 'react-native-svg';

const xml = color => `
<svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M2.25 3C2.25 1.34314 3.59315 0 5.25 0H6.75C8.40683 0 9.75 1.34314 9.75 3V7.5C9.75 9.15683 8.40683 10.5 6.75 10.5H5.25C3.59315 10.5 2.25 9.15683 2.25 7.5V3ZM0.75 6C1.16421 6 1.5 6.33577 1.5 6.75V7.5C1.5 9.57105 3.17894 11.25 5.25 11.25H6H6.75C8.82105 11.25 10.5 9.57105 10.5 7.5V6.75C10.5 6.33577 10.8358 6 11.25 6C11.6642 6 12 6.33577 12 6.75V7.5C12 10.3995 9.6495 12.75 6.75 12.75V14.25C6.75 14.6642 6.41423 15 6 15C5.58577 15 5.25 14.6642 5.25 14.25V12.75C2.35051 12.75 0 10.3995 0 7.5V6.75C0 6.33577 0.33579 6 0.75 6Z" fill="${
  color ? color : 'white'
}"/>
</svg>
`;

export default props => (
  <SvgXml
    xml={xml(props.color)}
    width={props.style.width || '100%'}
    height={props.style.height || '100%'}
  />
);
