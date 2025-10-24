import React, { Component } from 'react';
import withCounterHOC from './withCounterHOC';

 class ClickCounter extends Component {  
  render() {
    return (
      <div>
        <button onClick={this.props.increamentHandler}>{this.props.name} Click {this.props.count} times</button>
        
      </div>
    )
  }
}
export default withCounterHOC(ClickCounter,5);
