import React, { Component , PureComponent } from 'react'
import RegComp from './RegComp';
import PureComp from './PureComp';
import MemoComp from './MemoComp';

class ParentComp extends PureComponent {

    constructor(props) {
      super(props)
    
      this.state = {
         name: 'Nishanth'
      }
    }

    componentDidMount(){
        setInterval(() => {
            this.setState({
                name:'Nishanth'
            })
        }, 2000);
    }
    
  render() {
    console.log('*********************Parent Component Render*********************')
    return (
      <div>
        ParentComponent
        <MemoComp name={this.state.name} />
        {/* <RegComp name = {this.state.name}/>
        <PureComp name = {this.state.name}/> */}
      </div>
    )
  }
}

export default ParentComp
