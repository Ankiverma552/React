import React from 'react';
import  ReactDOM  from 'react-dom';

export default function PortalsDemo() {
  return ReactDOM.createPortal(
    <div>
        Portals Demo    
    </div>,
    document.getElementById('portals-root')
  )
}
