import React, { Component } from 'react'

export default class ConditionalRendering extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         isLoggedIn: false,
      }
    }
    
  render() {
    // if(this.state.isLoggedIn){
    //     return(<div>Welcome Ankita</div>)
    // }
    // else{
    //     return(<div>Welcome Guest</div>)
    // }

// let message;
//     if(this.state.isLoggedIn){
//        message=<div>Welcome Ankita</div>
//     }
//     else{
//         message=<div>Welcome Guest</div>
//     }
//     return(
//         <div>{message}</div>
//     )

// return(
// this.state.isLoggedIn ?
// <div>Welcome Ankita</div>: <div>Welcome Guest</div>
// )

return(
    this.state.isLoggedIn &&
    <div>Welcome Ankita</div>
    )
    
  }
}
