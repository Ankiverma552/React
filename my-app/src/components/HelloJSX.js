import React from 'react';

const Hello=()=>{
    return(
        //With JSX
        // <div>
        // <h1>Component without JSX</h1>
        // </div>

        React.createElement('div', {id:'hello', className:'helloClass'}, React.createElement('h1', null, 'Without JSX component'))
    )
}
export default Hello;