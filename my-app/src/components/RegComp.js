import React, { Component } from 'react'

export default class RegComp extends Component {
  render() {
    console.log('Reg comp')
    return (
      <div>
        Regular Comp {this.props.name}
        
      </div>
    )
  }
}
