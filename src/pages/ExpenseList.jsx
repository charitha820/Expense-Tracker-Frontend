function ExpenseList({ expenses }) {
  return (
    <div style={{ padding: "20px" }}>
     <h1
      style={{
        textAlign: "center",

        fontSize: "48px",

        fontWeight: "800",

        color: "#ffffff",

        marginBottom: "30px",

        letterSpacing: "1px",
      }}
    >
      📊 Expense List
    </h1>

      {expenses.length === 0 ? (
        <p
          style={{
            textAlign: "center",

            fontSize: "22px",

            color: "#cbd5e1",

            marginTop: "50px",

            padding: "20px",

            background: "rgba(255,255,255,0.08)",

            borderRadius: "20px",

            maxWidth: "500px",

            marginLeft: "auto",

            marginRight: "auto",

            backdropFilter: "blur(10px)",
          }}
        >
          📭 No expenses added yet. <br />
          Start adding expenses to see them here!
        </p>
     ) : (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
    {expenses.map((expense, index) => (
          <div
            key={index}
            className="expense-card"
            style={{
              background: "rgba(255,255,255,0.08)",

              backdropFilter: "blur(15px)",

              borderRadius: "20px",

              padding: "20px",

              marginBottom: "20px",

              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",

              border: "1px solid rgba(255,255,255,0.08)",

              width: "100%",

              maxWidth: "500px",
            }}
          >
          
            <h3>{expense.title}</h3>
            <p>Amount: ₹{expense.amount}</p>
            <p>Category: {expense.category}</p>
            <p>Date: {expense.date}</p>
            <p>Description: {expense.description}</p>
                    </div>
        ))}
      </div>
      )}
    </div>
  );
}

export default ExpenseList;