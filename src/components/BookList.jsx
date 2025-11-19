import SingleBook from "./SingleBook";
import Books from "../data/fantasy.json";
import { Row, Col } from "react-bootstrap";

const BookList = function () {
  return (
    <Row>
      {Books.map((book) => (
        <Col key={book.asin} xs={12} md={6} lg={4} className="mb-4">
          <SingleBook book={book} />
        </Col>
      ))}
    </Row>
  );
};

export default BookList;
