import Card from "react-bootstrap/Card";
import { Component } from "react";

class SingleBook extends Component {
  state = {
    selected: false,
  };

  toggleSelected = () => {
    this.setState((prevState) => ({
      selected: !prevState.selected,
    }));
  };

  render() {
    const { book } = this.props;

    return (
      <Card
        style={{
          width: "18rem",
          border: this.state.selected
            ? "3px solid red"
            : "1px solid transparent",
          cursor: "pointer",
        }}
        className="mb-3"
        onClick={this.toggleSelected}
      >
        <Card.Img variant="top" src={book.img} alt={book.title} />
        <Card.Body>
          <Card.Title>{book.title}</Card.Title>
        </Card.Body>
      </Card>
    );
  }
}

export default SingleBook;
