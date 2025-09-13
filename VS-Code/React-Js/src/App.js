import './App.css';
import { React , Component } from 'react';
import PortalDemo from './Components/PortalDemo';
import ClickCounter from './Components/ClickCounter';
import HoverCounter from './Components/HoverCounter';


class App extends Component{
  render(){
    return(
      <div className='App'>
        <HoverCounter />
      </div>
    )
    }
  }


export default App;
