import React, { Component } from "react";
import LifecycleB from "./LifecycleB";

class LifecycleA extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "Nishanth",
    };
    console.log("LifecycleA Constructor");
  }

  static getDerivedStateFromProps(props, state) {
    console.log("Lifecycle A getDerivedStateFromProps");
    return null;
  }

  componentDidMount() {
    console.log("Lifecycle A ComponentDidMount");
  }

  shouldComponentUpdate(){
    console.log('Lifecycle A ShouldComponentUpdate')
    return true
  }

  getSnapshotBeforeUpdate(prevProps,prevState){
    console.log('Lifecycle A GetSnapShotBeforeUpdate')
    return null
  }

  componentDidUpdate(){
    console.log('Lifecycle A ComponentDidUpdate')
  }

  changeState = () =>(
    this.setState({
        name: 'codevolution'
    }
    )
  )

  render() {
    console.log("Lifecycle A render");
    return (
      <div>
        <div>Lifecycle A</div>
        <button onClick={this.changeState}>Change Sate</button>
        <LifecycleB />
      </div>
    );
  }
}

export default LifecycleA;
