import './App.css';
import Example from './components/Example';


function App() {
  return (
    <>
    <Example/>
    </>
  );
}

export default App;





// function App() {
  
//   const [color , setColor] = useState("Blue");
  
//   return (
//     <div className="App">
//       <h1>My fav color is {color}</h1>
//       <button onClick={() => { setColor("Red")}}>Red</button>
//     </div>
//   );
// }

// function App(){
//   const [car ,setCar] = useState({
//     brand : "Ferrari" ,
//     color : "Blue",
//     city : "Roma",
//     year : "2023"
//   });

//   const changeColor = () =>{
//     setCar((prev) =>{
//       return {...prev , color : "Red"};
//     })
//   }

//   return(
//     <div className='App'>
//       <h1>My {car.brand}</h1>
//       <h2>It is an {car.color} {car.city} from {car.year}</h2>
//       <button onClick={changeColor}>Red</button>
//     </div>
//   )
// }


