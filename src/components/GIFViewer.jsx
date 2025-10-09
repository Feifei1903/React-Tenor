import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, Row, Button, Col, Badge } from 'react-bootstrap';

const TENOR_URL = 'https://tenor.googleapis.com/v2';
const TENOR_KEY = 'AIzaSyDMXFI2h8_4MEZo8lISbLz-77-AdpL6u-Q';

export default function GIFViewer() {
    const [gifs, setGIFS] = useState([]);
    const [term, setTerm] = useState('');
    const [suggestion, setSuggetion] = useState([]);

    useEffect(() => {
        onFeatured();
    }, [])

    const handleChange = (e) => {
        setTerm(e.target.value);
    };

    const searchGif = ( random = false, localTerm = '') => {
        if (!localTerm) localTerm = term;
        //if dosnt exist it gives an error

        if (!localTerm) {
            return;
        }
        let url = `${TENOR_URL}/search?key=${TENOR_KEY}&q=${localTerm}`
        if (random) {
            url += "&random=true&limit=1"
        };

        axios.get(url)
            .then(response => {
                console.log(response.data);
                setGIFS(response.data.results);
                //
                getSuggestions(localTerm);
            })
            .catch(err => console.log(err))

        if (random !== true) setTerm('')
    };

    const getSuggestions = (_term) => {
        axios.get(`${TENOR_URL}/search_suggestions?key=${TENOR_KEY}&q=${_term}`)
            .then((response) => {
                console.log(response.data)
                setSuggetion(response.data.results)
            })
            .catch((error) => {
                console.log(error)
            });
    }
    const onFeatured = () => {
        axios.get(`${TENOR_URL}/featured?key=${TENOR_KEY}`)
            .then((response) => {
                console.log(response.data)
                setGIFS(response.data.results)
            })
            .catch((error) => {
                console.log(error)
            });
    }



    const gifComponents = gifs.map((g) => {
        return <GIFCard key={g.id} gif={g} />
    });


    const handleKeyUp = (e) => {
        if (e.key === 'Enter') {
            searchGif()
        }
    }

    const onSuggestionClick = (e) => {

        setTerm(e.target.id);
        searchGif(e, false, e.target.id);
        //false being dont want it random
    }
    return (
        <>

            <div className='search align-bottom'>
                <input type="text" value={term} onChange={handleChange} onKeyUp={handleKeyUp} />

                <Button className='mx-2' variant="primary" onClick={searchGif}>Search</Button>
                <Button variant='secondary' onClick={(e) => searchGif(e, true)}>Random</Button>
                <Button variant='warning' onClick={onFeatured}>Featured</Button>
            </div>
            <div className='badge '>
                {suggestion.map((badge, i) =>
                    <Badge key={i} bg="light" text="dark" size="2" id={badge} onClick={onSuggestionClick}>{badge}</Badge>
                )}
            </div>
            <Row md={3} xs={1} className='g-4'>
                {gifComponents}
            </Row>
        </>
    );
}

const GIFCard = ({ gif }) => {
    return (
        <Col>
            <Card>
                <Card.Img variant='top' src={gif.media_formats.mediumgif.url} />
                <Card.Body>
                    <Card.Title><a target="_blank" href={gif.itemurl}> {gif.content_description}</a></Card.Title>

                </Card.Body>
            </Card>
        </Col>
    );
}