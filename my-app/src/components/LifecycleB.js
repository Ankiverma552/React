import React, { Component } from 'react'

export default class LifecycleB extends Component {
    constructor(props) {
        super(props)

        this.state = {
            name: 'Ankita'
        }
        console.log('LifecycleB constructor')
    }
     



    // The app component is wrapped around 'React.StrictMode'.
    // One of the behaviors of StrictMode is that it intentionally invokes certain lifecycle methods,
    //  such as constructor, getDerivedStateFromProps, and componentDidMount, twice. 
    //  This helps catch potential issues related to side effects and state changes during rendering. 
    //  So, the console.log is performed twice.
    static getDerivedStateFromProps(props,state) {
        console.log('LifecycleB getDerivedStateFromProp');
        return null;
    }

    componentDidMount(){
      console.log('Lifecycle B componentDidMount');
    }
    shouldComponentUpdate(){
        console.log('Licecycle B shouldComponentUpdate')
        return true
    }
    getSnapshotBeforeUpdate(prevProps, prevState){
        console.log('Lifecycle B getSnapshotBeforeUpdate')
        return null
    }
    componentDidUpdate(prevProps, prevState, snapshot){
        console.log('Lifecycle B componentDidUpdate')
    }


    render() {
     console.log('Lifecycle B render')
        return (
            <div>
                Lifecycle B

            </div>
        )
    }
}
