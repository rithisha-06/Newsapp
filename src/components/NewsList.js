import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import myImage from '../images/banner.png';


const NewsList = ({title,description,src,url}) => {
  return (
    <Card className='mb-3 d-inline-block mx-3 my-3 px-3 py-3' style={{ maxWidth:'345px' }}>
      <Card.Img style={{height:'200px', width:'300px'}} variant="top" src={src? src:myImage} />
      <Card.Body>
        <Card.Title>{title.slice(0,60)}</Card.Title>
        <Card.Text>
          {description? description.slice(0,100):
          'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry'}
        </Card.Text>
        <Button variant="primary" href={url}>Read more</Button>
      </Card.Body>
    </Card>
  )
}

export default NewsList
