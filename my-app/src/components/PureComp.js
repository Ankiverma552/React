import React, { Component, PureComponent } from 'react'

export default class PureComp extends PureComponent {
  
  render() {
    console.log('Pure comp')
    return (
      <div>
        Pure Component {this.props.name}
        
      </div>
    )
  }
}
