import React, { Component, PureComponent } from 'react'
import PureComp from './PureComp'
import RegComp from './RegComp'
import MemoComp from './MemoComp'

// export default class ParentPureRegComp extends Component {
    export default class ParentPureRegComp extends PureComponent {

    constructor(props) {
      super(props)
    
      this.state = {
         name:'Ankita'
      }
    }
    componentDidMount(){
        setInterval(()=>{
            this.setState({
                name:'Shubham'
            })
        },2000)
    }
    
  render() {
    console.log('Parent comp')
    return (
      <div>
        Parent Component
        {/* <PureComp name={this.state.name}/>
        <RegComp name={this.state.name}/> */}
        <MemoComp name={this.state.name}/>

        
      </div>
    )
  }
}
