import React, { Component } from 'react';
import withCounterHOC from './withCounterHOC';

 class HoveredCounter extends Component {
  
    
  render() {
    return (
      <div>
        <h1 onMouseEnter={this.props.increamentHandler}> Hovered {this.props.count} times</h1>
        
      </div>
    )
  }
}
export default withCounterHOC(HoveredCounter,10);
