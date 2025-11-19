import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import MyNav from "./components/MyNav";
import MyFooter from "./components/MyFooter";
import Welcome from "./components/Welcome";
import fantasy from "./data/fantasy.json";
import { Container, Row, Col } from "react-bootstrap";
import BookList from "./components/BookList";

function App() {
  return (
    <>
      <MyNav />
      <Container>
        <Welcome />
        <BookList />
      </Container>
      <MyFooter />
    </>
  );
}

export default App;
