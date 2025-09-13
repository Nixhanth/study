import React, { Component } from "react";

class LifecycleB extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "Nishanth",
    };
    console.log("LifecycleB Constructor");
  }

  static getDerivedStateFromProps(props, state) {
    console.log("LifecycleB getDerivedStateFromProps");
    return null;
  }

  componentDidMount() {
    console.log("LifecycleB ComponentDidMount");
  }

  shouldComponentUpdate(){
    console.log('Lifecycle B ShouldComponentUpdate')
    return true
  }

  getSnapshotBeforeUpdate(prevProps,prevState){
    console.log('Lifecycle B GetSnapShotBeforeUpdate')
    return null
  }

  componentDidUpdate(){
    console.log('Lifecycle B ComponentDidUpdate')
  }


  render() {
    console.log("LifecycleB  render");
    return (
    <div>
         <div>Lifecycle B</div>
    </div>
    )
  }
}

export default LifecycleB;
