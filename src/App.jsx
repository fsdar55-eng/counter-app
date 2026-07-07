
import { useState } from 'react'
// import APPs from './components/AppLayout.jsx';
// import Cards from './components/Cards.jsx';
// import Dashboards from './components/Dashboards.jsx';
import './App.css'
// import Card from './components/Card'
// import BasicExample from './components/Navbar'
// import ControlledCarousel from './components/Carousel.jsx'
// import Heading from './components/Heading.jsx'
// // import { Hero, Heroo,Heroo3 ,Heroo4} from './components/Hero.jsx'

// import Hero from './components/Hero.jsx'


// function Header() {

//   return (

//     <h1>Headers</h1>

//   )

// }

// function Footer() {

//   return (

//     <div>

//       <h1>footers</h1>

//     </div>

//   )

// }


// function App() {
//     return (

//         <div>

//             <BasicExample />

//             <ControlledCarousel />

//             <Heading />

//             <Hero />
          
//         </div>

//     )




// }



// function App () {

//     const[name, setName]= useState("Order Now")

// function runs (){

// setName  ("Order Done")


// }

// return(

// <div>

// <h2>{name}</h2>

// <button onClick={runs}>Click Me</button>

// </div>


// )


// }
// export default App


// function App() {

// return(

// <div>
// {/* 
// <APPs/>

// <Cards/> */}
// <Dashboards/>

// </div>


// )




// }


// export default App;

function App(){

    const [count, setCount] = useState(0)

return(

<div className='main'>

<div className='parent'>

<div className='child'>

       <div className='child1'>
        <h2 className='g1'>C</h2>
        <h2 className='g2'>O</h2>
        <h2 className='g3'>U</h2>
        <h2 className='g4'>N</h2>
        <h2 className='g5'>T</h2>
        <h2 className='g6'>E</h2>
        <h2 className='g7'>R</h2>
        <h2 className='g8'>A</h2>
        <h2 className='g9'>P</h2>
        <h2 className='g10'>P</h2>
       </div>

    <h1 className='pb-5'>{count}</h1>

<button onClick={()=>setCount(count + 1)} className='Increments' >Increment</button>

<button  onClick={()=>setCount(0)}  className='reset mx-4' >Reset</button>

<button onClick={()=> setCount(count - 1)} disabled={count == 0} className='Decrement' >Decrement</button>

</div>



</div>
</div>
    
)



}

export default App;


