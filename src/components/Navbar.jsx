import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <h2>Expense Tracker</h2>

      <ul>
        <li>
          <Link to="/">Dashboard</Link>
        </li>

        <li>
          <Link to="/add-expense">Add Expense</Link>
        </li>

        <li>
          <Link to="/expenses">Expense List</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;