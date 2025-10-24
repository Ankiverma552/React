import React, { Component } from 'react'
import { UserConsumer } from './UserContext'

export default class ComponentF extends Component {
  render() {
    return (
      <div>
        This is last component in our nested component tree
        <UserConsumer>
            {
                (username)=>{
                    return <div>Hello {username}</div>
                }
            }
        </UserConsumer>
        
      </div>
    )
  }
}
