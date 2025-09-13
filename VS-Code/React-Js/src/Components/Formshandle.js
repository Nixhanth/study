import React, { Component } from 'react'

export class Formshandle extends Component {

  constructor(props) {
    super(props)
  
    this.state = {
       username :'',
       comments : '',
       topics:'react'
    }
  }

  handleSubmit = event =>{
    alert(`${this.state.username} ${this.state.comments} ${this.state.topics}`)
    event.preventDefault()
  }

handleusernameChange = (event) =>{
  this.setState({
    username : event.target.value
  })
}

handlecommentsChange =(event) =>{
  this.setState({
    comments : event.target.value
  })
}

handletopicChange =(event) =>{
  this.setState({
    topics : event.target.value
  })
}

  render() {
    const {username , topics, comments} = this.state
    return (
      <form onSubmit={this.handleSubmit}>
        <div>
          <label>Username</label>
          <input type='text' value={username} onChange={this.handleusernameChange}/>
        </div>
        <div>
          <label>Comments</label>
          <textarea value={this.state.comments} onChange={this.handlecommentsChange}></textarea>
        </div>
        <div>
          <label>Topic</label>
          <select value={this.state.topics} onChange={this.handletopicChange}>
            <option value='react'>React</option>
            <option value='angular'>Angular</option>
            <option value='vue'>Vue</option>
          </select>
        </div>
        <button type='submit'>Submit</button>
      </form>
    )
  }
}

export default Formshandle
