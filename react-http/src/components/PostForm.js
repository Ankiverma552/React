import React, { Component } from 'react';
import axios from 'axios'

export default class PostForm extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         userId:'',
         title:'',
         body:''
      }
    }
    changeHandler=(e)=>{
        this.setState({
            [e.target.placeholder]:e.target.value
        })
    }
    submitHandler=(e)=>{
        e.preventDefault();
        console.log(this.state);
        axios.post('https://jsonplaceholder.typicode.com/posts',this.state)
        .then(response => {
            console.log(response);
        })
        .catch(error => {
            console.log(error);
        });

    }
    
  render() {
    const{userId,title,body}=this.state
    return (
      <div>
        <form onSubmit={this.submitHandler}>
            <div>
            <input type='text' placeholder='userId' value={userId} onChange={this.changeHandler}></input>
            </div>
            <div>
            <input type='text' placeholder='title' value={title} onChange={this.changeHandler}></input>
            </div>
            <div>
            <input type='text' placeholder='body' value={body} onChange={this.changeHandler}></input>
            </div>
            <button>Submit</button>
        </form>
        
      </div>
    )
  }
}
