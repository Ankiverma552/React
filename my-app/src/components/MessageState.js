import React, { Component } from 'react';

class MessageState extends Component {
    constructor(){
        super()
        this.state={
            message: 'Welcome Visitor'
        }
    }
    changeMessage(){
        this.setState({
            message: 'Change Message'
        })
    }
    render() {
        return (
            <div>
                <h1>{this.state.message}</h1>
                <button onClick={()=>this.changeMessage()}>Change Message</button>
        
            </div>
        )
    }
}
export default MessageState;