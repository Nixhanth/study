import React, {Component} from "react"

class Message extends Component {

    constructor(){
        super()
            this.state = {
                message : 'Welcome Visitors'
            }
    }

    ChangeMessage(){
        this.setState ({
            message : 'Thanks For Subscribing'
        })
    }


    render() {
        return (
            <div>
                <h1>{this.state.message}</h1>
                <button onClick={() => this.setState ({
                                message : 'Thanks For Subscribing'
                                    })}>Subscribe</button>
            </div>
        )
    }
}


export default Message
