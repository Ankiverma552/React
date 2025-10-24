import React, { Component } from 'react'

export default class CounterRenderProp extends Component {
    constructor(props) {
        super(props)
      
        this.state = {
           count:0
        }
      }
  
      increamentHandler=()=>{
          this.setState((prevState)=>({
              count:prevState.count+1
          }))
      }
  render() {
    return (
      <div>
        {/* {this.props.render(this.state.count, this.increamentHandler)} */}
        {this.props.children(this.state.count, this.increamentHandler)}

        
      </div>
    )
  }
}
