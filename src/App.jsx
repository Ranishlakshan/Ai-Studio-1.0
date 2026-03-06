import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Header from './components/Header';
import Items from './pages/Items';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import Diagrams from './pages/Diagrams';
import Orders from './pages/Orders';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Header />
        <Routes>
          <Route path="/items" element={<Items />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/diagrams" element={<Diagrams />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/" element={<div>Welcome to the App</div>} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
