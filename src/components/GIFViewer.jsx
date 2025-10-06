import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, Row } from 'react-bootstrap';
const TENOR_URL = 'https://tenor.googleapis.com/v2';
const TENOR_KEY = 'AIzaSyDMXFI2h8_4MEZo8lISbLz-77-AdpL6u-Q';

export default function GIFViewer(){
    const [gifs, setGIFS] = useState([])

    useEffect(() => {
        axios.get(`${TENOR_URL}/featured?key=${TENOR_KEY}`)
             .then((response)=> {
                console.log(response.data)
                setGIFS(response.data.results)
             })
             .catch((error) => {
                console.log(error)
             });
    }, [])

    const gifComponents = gifs.map((g) =>{
        return <GIFCard key={g.id} gif={g}/>
    });


    return(
        <Row md={3} xs={1} className='g-4'>
      {gifComponents}  
        </Row>
    );
}

const GIFCard = ({ gif }) => {
    return(
        <Card>
            <Card.Img variant='top' src={gif.media_formats.mediumif.url}/>
            <Card.Body>
                <Card.Title><a  href={gif.itemurl}></a>{gif.title}</Card.Title>
            </Card.Body>
        </Card>
    );
}