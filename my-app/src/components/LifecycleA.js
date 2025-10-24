import React, { Component } from 'react'
import LifecycleB from './LifecycleB'

export default class LifecycleA extends Component {
    constructor(props) {
        super(props)

        this.state = {
            name: 'Ankita'
        }
        console.log('LifecycleA constructor')
    }
     



    // The app component is wrapped around 'React.StrictMode'.
    // One of the behaviors of StrictMode is that it intentionally invokes certain lifecycle methods,
    //  such as constructor, getDerivedStateFromProps, and componentDidMount, twice. 
    //  This helps catch potential issues related to side effects and state changes during rendering. 
    //  So, the console.log is performed twice.
    static getDerivedStateFromProps(props,state) {
        console.log('LifecycleA getDerivedStateFromProp');
        return null;
    }

    componentDidMount(){
      console.log('Lifecycle A componentDidMount');
    }

    shouldComponentUpdate(){
        console.log('Licecycle A shouldComponentUpdate')
        return true
    }
    getSnapshotBeforeUpdate(prevProps, prevState){
        console.log('Lifecycle A getSnapshotBeforeUpdate')
        return null
    }
    componentDidUpdate(prevProps, prevState, snapshot){
        console.log('Lifecycle A componentDidUpdate')
    }

    handleStateChange=()=>{
        this.setState({
            name:'Nikita'
        })
    }


    render() {
     console.log('Lifecycle A render')
        return (
            <div>
                Lifecycle A
            <button onClick={this.handleStateChange}>Change State</button>
                <LifecycleB/>

            </div>
        )
    }
}
