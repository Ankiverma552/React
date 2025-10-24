import React, { Component } from 'react'

export default class UserRenderProp extends Component {
  render() {
    return (
      <div>
        {this.props.render(false)}
        
      </div>
    )
  }
}
