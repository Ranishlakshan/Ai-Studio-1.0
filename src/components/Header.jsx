import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <nav>
        <ul>
          <li><Link to="/items">Items</Link></li>
          <li><Link to="/contact-us">Contact Us</Link></li>
          <li><Link to="/about-us">About Us</Link></li>
          <li><Link to="/diagrams">Diagrams</Link></li>
          <li><Link to="/orders">Orders</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;