import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Nav from "./Nav";
import Home from "./Home";
import PostPage from "./PostPage";
import EditPost from "./EditPost";
import NewPost from "./NewPost";
import About from "./About";
import Missing from "./Missing";
import { DataProvider } from "./Context/DataContext";

const App = () => {
  return (
    <div className="App">
      <Router>
        <Header title="React Router Project" />
        <DataProvider>
          <Nav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post" element={<NewPost />} />
            <Route path="/edit/:id" element={<EditPost />} />
            <Route path="/post/:id" element={<PostPage />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Missing />} />
          </Routes>
          <Footer />
        </DataProvider>
      </Router>
    </div>
  );
};

export default App;
