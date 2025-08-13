import React from "react";
import { Card, Button } from "react-bootstrap";

class App extends React.Component {
  state = {
    person: {
      fullName: "cristiano ronaldo",
      bio: "Portuguese professional soccer player who currently plays as a forward for Real Madrid",
      imgSrc: "https://media.gettyimages.com/id/962792890/fr/photo/kiev-ukraine-cristiano-ronaldo-of-real-madrid-lifts-the-uefa-champions-league-trophy-following.jpg?s=612x612&w=gi&k=20&c=WNmi0OYxFQ2KxI5LKSdCg9HkqpWA3ATTca26a37EI94=",
      profession: "Professional Football Player"
    },
    shows: false,
    timeSinceMount: 0
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="d-flex flex-column align-items-center p-4">
        <h1 className="mb-4">My First Class Component</h1>
        <Button variant={shows ? "danger" : "primary"} onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </Button>

        {shows && (
          <Card style={{ width: "20rem", marginTop: "20px", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }}>
            <Card.Img variant="top" src={person.imgSrc} />
            <Card.Body>
              <Card.Title>{person.fullName}</Card.Title>
              <Card.Text>{person.bio}</Card.Text>
              <Card.Subtitle className="mb-2 text-muted">{person.profession}</Card.Subtitle>
            </Card.Body>
          </Card>
        )}

        <p className="mt-3">⏳ Time since mount: {timeSinceMount} seconds</p>
      </div>
    );
  }
}

export default App;
