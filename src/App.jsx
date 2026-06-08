import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import ExpenseList from "./pages/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(10000);

        return (
  <BrowserRouter>
    <Navbar />

    <Routes>
      <Route
        path="/"
        element={
          <Dashboard
            expenses={expenses}
            budget={budget}
            setBudget={setBudget}
          />
        }
      />

      <Route
        path="/add-expense"
        element={
          <AddExpense
            expenses={expenses}
            setExpenses={setExpenses}
          />
        }
      />

      <Route
        path="/expenses"
        element={<ExpenseList expenses={expenses} />}
      />
    </Routes>
  </BrowserRouter>
);
}

export default App;