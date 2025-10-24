import React, { Component } from 'react';

// Higher-Order Component (HOC) function
// const UpdatedComponent = OriginalComponent => {

const withCounterHOC = (WrappedComponent,incrementvalue) => {
    // Define a new class component that extends React.Component
    // class NewComponent extends Component {

    class WithCounterHOC extends Component {
        constructor(props) {
            super(props)
          
            this.state = {
               count:0
            }
          }
      
          increamentHandler=()=>{
              this.setState((prevState)=>({
                  count:prevState.count+incrementvalue
              }))
          }
        render() {
            // Render the OriginalComponent with the new functionality or props
            return <WrappedComponent count={this.state.count} 
            increamentHandler={this.increamentHandler}
            {...this.props}
            />;
        }
    }

    // Return the new component
    return WithCounterHOC;
};

export default withCounterHOC;
