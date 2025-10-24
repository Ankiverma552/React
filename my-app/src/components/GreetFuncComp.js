import React from 'react';

// function Greet(){
//     return <h1>Hello Ankita!</h1>
// }

const GreetFuncComp=(props)=>{
    return (
    <div><h1>Hello {props.name} - {props.skill}</h1>{props.childern}</div>)
}
export default GreetFuncComp;