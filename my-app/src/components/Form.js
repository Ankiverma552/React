import React, { Component } from 'react'

export default class Form extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         username:'',
         comment:'',
         skill:'React'
      }
    }

    handleUsernameChange(event) {
        this.setState({
            username: event.target.value
        })
    }
    handleCommentChange(event) {
        this.setState({
            comment: event.target.value
        })
    }
    handleSkillChange(event) {
        this.setState({
            skill: event.target.value
        })
    }
    
  render() {
    return (
      <div>
        <form>
            <div>
           <label>Username:</label>
           <input type='text' value={this.state.username} onChange={(e)=>this.handleUsernameChange(e)}></input>
           </div>
           <div>
           <label>Comment:</label>
           <textarea value={this.state.comment} onChange={(e)=>this.handleCommentChange(e)}></textarea>
           </div>
           <div>
           <label>Skill:</label>
           <select value={this.state.skill} onChange={(e)=>this.handleSkillChange(e)}>
            <option value='react'>Reactjs</option>
            <option value='vue'>Vuejs</option>
            <option value='angular'>Angularjs</option>
           </select>
           </div>
        </form>
        
      </div>
    )
  }
}
