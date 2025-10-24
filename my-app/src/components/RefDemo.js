import React, { Component } from 'react'

 export default class RefDemo extends Component {

  constructor(props) {

    super(props)

    // this.inputRef=React.createRef();

    this.cbRef=null;

    this.setCbRef=(element)=>{

      this.cbRef=element

    }

 

  }

 

  componentDidMount(){

    // console.log(this.inputRef);

    // this.inputRef.current.focus();

    if(this.cbRef){

      console.log(this.cbRef);

      this.cbRef.focus();

    }

 

  }

  handleInput=()=>{

    // alert(this.inputRef.current.value);

    alert(this.cbRef.value);

  }

 

  render() {

    return (

      <div>

        {/* <input type='text' ref={this.inputRef}></input> */}

        <input type='text' ref={this.setCbRef}></input>

        <button onClick={this.handleInput}>Click</button>

    
      </div>

    )

  }

}
