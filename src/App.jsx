import { Container, Row, Col } from 'react-bootstrap';
import GIFViewer from './components/GifViewer';
export default function App(){
  return(
    <>
    <Container>
      <Row>
        <Col>
        <GIFViewer/>
        </Col>
      </Row>
    </Container>
    </>
  );
}