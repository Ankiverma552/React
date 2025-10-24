import React from 'react'



const FunctionClick=()=> {

    //  function clickHandler(){

    //     console.log('button Clicked');

    // }

    const clickHandler = () => {

        console.log('functional component button Clicked');

    }

    return (

        <div>

            <button onClick={clickHandler}>onClick Function Component</button>

            {/* <button onClick={()=>clickHandler()}>onClick</button> */}





        </div>

    )

}



export default FunctionClick