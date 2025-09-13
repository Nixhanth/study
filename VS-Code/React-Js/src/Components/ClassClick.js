import React, { Component } from 'react'

class ClassClick extends Component {

    ClickHandler(){
        console.log('Event Clicked')
    }

  render() {
    return (
      <div>
        <button onClick={this.ClickHandler}>Clickme</button>
      </div>
    )
  }
}

export default ClassClick
