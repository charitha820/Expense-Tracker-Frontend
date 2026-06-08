import { useState } from "react";
function AddExpense({ expenses, setExpenses }) {
  const [title, setTitle] = useState("");

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const handleSubmit = (e) => {
  e.preventDefault();

  const expense = {
    title,
    amount,
    category,
    date,
    description,
  };
  setExpenses([...expenses, expense]);
  setTitle("");
  setAmount("");
  setCategory("");
  setDate("");
  setDescription("");
  
  console.log(expense);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",

        maxWidth: "700px",

        margin: "40px auto",

        padding: "35px",

        background: "rgba(255,255,255,0.08)",

        backdropFilter: "blur(15px)",

        borderRadius: "25px",

        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "800",
          marginBottom: "30px",

          color: "#ffffff",

          letterSpacing: "1px",

          textAlign: "center",
        }}
      >
        💸 Add Expense
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "500px",
  }}
>
       <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            fontSize: "16px",
            marginBottom: "20px",
            background: "rgba(255,255,255,0.12)",
            color: "white",
            backdropFilter: "blur(10px)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            fontSize: "16px",
            marginBottom: "20px",
            background: "rgba(255,255,255,0.12)",
            color: "white",
            backdropFilter: "blur(10px)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",

            borderRadius: "12px",

            border: "none",

            outline: "none",

            fontSize: "16px",

            marginBottom: "20px",

            background: "rgba(255,255,255,0.12)",

            color:' #c7c7c8',

            backdropFilter: "blur(10px)",

            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>              
        </select>

        <input
          type="date"
          style={{
            width: "100%",
            padding: "14px",

            borderRadius: "12px",

            border: "none",

            outline: "none",

            fontSize: "16px",

            marginBottom: "20px",

            background: "rgba(255,255,255,0.12)",

            color:' #c7c7c8',

            backdropFilter: "blur(10px)",

            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <textarea
          placeholder="Description"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            width: "100%",

            padding: "14px",

            borderRadius: "12px",

            border: "none",

            outline: "none",

            fontSize: "16px",

            marginBottom: "20px",

            background: "rgba(255,255,255,0.12)",

            color: "white",

            backdropFilter: "blur(10px)",

            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        ></textarea>

        <button
          className="add-expense-btn"
          type="submit"
          style={{
            width: "100%",
            padding: "15px",
            border: "none",
            borderRadius: "14px",
            background:
              "linear-gradient(135deg,#3b82f6,#2563eb)",
            color: "white",
            fontSize: "18px",
            fontWeight: "700",
            cursor: "pointer",
            marginTop: "10px",
            boxShadow:
              "0 8px 20px rgba(37,99,235,0.3)",
          }}
        >
          ➕ Add Expense
        </button>
      </form>
    </div>
  );
}

export default AddExpense;
