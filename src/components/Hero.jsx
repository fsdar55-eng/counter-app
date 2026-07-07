import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import img5 from '../assets/images/img5.webp'
import img6 from '../assets/images/img6.webp'
import img7 from '../assets/images/img7.webp'
import img8 from '../assets/images/img8.webp'
function Hero() {
    return (

        <div className='mains row '>

            <div className='cardss  col-12 col-sm-12 col-md-6 col-lg-3'>
                <Card className='row' style={{ width: '18rem' }}>
                    <img src={img5} alt="" />
                    <Card.Body>


                    </Card.Body>

                </Card>
                <Button className="btns rounded-pill  my-3 px-5 mx-5" variant="outline-light">ORDER NOW</Button>
            </div>

            <div className='cards col-12 col-sm-12 col-md-6 col-lg-3'>
                <Card className='row' style={{ width: '18rem' }}>
                    <img src={img5} alt="" />
                    <Card.Body>


                    </Card.Body>

                </Card>
                <Button className="btns rounded-pill  my-3 px-5 mx-5" variant="outline-light">ORDER NOW</Button>
            </div>

            <div className='cards col-12 col-sm-12 col-md-6 col-lg-3'>
                <Card className='row' style={{ width: '18rem' }}>
                    <img src={img5} alt="" />
                    <Card.Body>


                    </Card.Body>

                </Card>
                <Button className="btns rounded-pill  my-3 px-5 mx-5" variant="outline-light">ORDER NOW</Button>
            </div>

            <div className='cards col-12 col-sm-12 col-md-6 col-lg-3'>
                <Card className='row' style={{ width: '18rem' }}>
                    <img src={img5} alt="" />
                    <Card.Body>


                    </Card.Body>

                </Card>
                <Button className="btns rounded-pill  my-3 px-5 mx-5" variant="outline-light">ORDER NOW</Button>
            </div>

        </div>
    );
}

// function Heroo() {

//     return (

//         <div>


//             <Card className='row' style={{ width: '18rem' }}>
//                 <img src={img6} alt="" />
//                 <Card.Body>


//                 </Card.Body>

//             </Card>
//             <Button className="btns rounded-pill  my-3 px-5 mx-5" variant="outline-light">ORDER NOW</Button>
//         </div>


//     )

// }
// function Heroo3() {

//     return (

//         <div>


//             <Card className='row' style={{ width: '18rem' }}>
//                 <img src={img7} alt="" />
//                 <Card.Body>


//                 </Card.Body>

//             </Card>
//             <Button className="btns rounded-pill  my-3 px-5 mx-5" variant="outline-light">ORDER NOW</Button>
//         </div>


//     )

// }


// function Heroo4() {

//     return (

//         <div>


//             <Card className='row' style={{ width: '18rem' }}>
//                 <img src={img8} alt="" />
//                 <Card.Body>


//                 </Card.Body>

//             </Card>
//             <Button className="btns rounded-pill  my-3 px-5 mx-5" variant="outline-light">ORDER NOW</Button>
//         </div>


//     )

// }
// export { Hero, Heroo, Heroo3, Heroo4 }


export default Hero;