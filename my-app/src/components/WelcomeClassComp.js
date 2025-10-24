import React, { Component } from 'react';

class WelcomeClassComp extends Component {
    render() {
        return (
            <div>
                <h1> New Class Component</h1>
          <h1> {this.props.name} - {this.props.skill} </h1>
            </div>
        )
    }
}
export default WelcomeClassComp;