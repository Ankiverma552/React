import React, { Component } from 'react';
import axios from 'axios'

export default class PostList extends Component {
    constructor(props) {
        super(props)

        this.state = {
            posts: [],
            errormsg:''
        }
    }
    componentDidMount() {
        axios.get('https://jsonplaceholder.typicode.com/posts')
            .then(response => {
                console.log(response);
                this.setState({
                    posts: response.data
                })
            })
            .catch(error => {
                console.log(error);
                this.setState({
                    errormsg:'Error while retrieving data'
                })
            });
    }

    render() {
        return (
            <div>

                {this.state.posts.length ?
                    this.state.posts.map(post => (
                        <div key={post.id}>{post.title}</div>
                    )):null
    }
    {this.state.errormsg && <div>{this.state.errormsg}</div>}
            </div>
        )
    }
}
