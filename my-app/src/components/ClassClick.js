import React, { Component } from 'react'

 

 class ClassClick extends Component {

 clickHandler=()=>{

  console.log('class component button clicked')

    }

//   clickHandler(){

//     console.log('class component button clicked')

//       }

  render() {

    return (

      <div>

        <button onClick={this.clickHandler}>on Click Class Component</button>

       

      </div>

    )

  }
}
export default ClassClick