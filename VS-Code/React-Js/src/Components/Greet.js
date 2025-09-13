import React from "react"

// function Greet(){
//     return <h1>Hello Nishanth From Greet function</h1>
// }

const Greet = (props) => {
    console.log(props)
    return(
        <h1>Hello Nishanth this is from arrow function {this.props.name}</h1>
    )
}

const MyButton = () => <button>New button</button>
export default Greet 
// export default Greet