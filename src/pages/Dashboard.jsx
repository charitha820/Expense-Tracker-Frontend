import "./Dashboard.css";

function Dashboard({ expenses, budget, setBudget }) {
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const categories = new Set(
    expenses.map((expense) => expense.category)
  );

  const remainingBudget = budget - totalExpenses;

  let healthScore = 100;

if (budget > 0) {
    const spendingPercentage = (totalExpenses / budget) * 100;

    if (spendingPercentage > 90) {
      healthScore = 40;
    } else if (spendingPercentage > 75) {
      healthScore = 60;
    } else if (spendingPercentage > 50) {
      healthScore = 80;
    }
  }
  let healthStatus = "Excellent";

  if (healthScore <= 40) {
    healthStatus = "Needs Improvement";
  } else if (healthScore <= 60) {
    healthStatus = "Average";
  } else if (healthScore <= 80) {
    healthStatus = "Good";
  }
  let insight = "Your spending is under control.";

  const categoryTotals = {};

  expenses.forEach((expense) => {
    if (!categoryTotals[expense.category]) {
      categoryTotals[expense.category] = 0;
    }

    categoryTotals[expense.category] += Number(expense.amount);
  });

  console.log("Budget:", budget);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <div
          className="welcome-banner"
          style={{
            background:
              "linear-gradient(135deg, #e0f2fe 0%, #93c5fd 50%, #3b82f6 100%)",
            padding: "35px",
            marginBottom: "30px",
            marginTop: "5px",
            color: "#000000d2",
            borderRadius: "12px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
        <h2
          className="welcome-title"
          style={{
            fontSize: "40px",
            fontWeight: "800",
            marginBottom: "12px",
            letterSpacing: "1px",

            textShadow:
              "0 2px 10px rgba(255,255,255,0.3)",
          }}
        >
          👋 Welcome Back, Charitha
        </h2>

        <p
          style={{
            fontSize: "20px",
            marginTop: "8px",
          }}
        >
          Manage your finances smarter with AI.
        </p>

        <p
          style={{
            marginTop: "15px",
            fontSize: "16px",
            fontWeight: "600",
            letterSpacing: "2px",
            color: "#1e3a8a",
          }}
        >
          Track • Analyze • Save
        </p>
      </div>
      <div
          style={{
            marginBottom: "30px",
          }}
        >
          <h3
            style={{
              marginBottom: "12px",
              color: "#ffffff",
            }}
          >
            💰 Monthly Budget
          </h3>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "320px",
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(15px)",
              borderRadius: "16px",
              padding: "10px 15px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            }}
          >
            <span
              style={{
                fontSize: "24px",
                marginRight: "10px",
                color: "#22c55e",
                fontWeight: "bold",
              }}
            >
              ₹
            </span>

            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: "white",
                fontSize: "18px",
                width: "100%",
              }}
            />
          </div>
        </div>
            
      <div
        style={{
          display: "flex",
          gap: "20px",

          flexWrap: "wrap",

          justifyContent: "center",
        }}
      >
        <div className="card">
          <h3
            style={{
              color: "#e2e8f0",
              marginBottom: "15px",
            }}
          >
            💰 Total Expenses
          </h3>

          <p
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#9b0202eb",
            }}
          >
            ₹{totalExpenses}
          </p>
        </div>

        <div className="card">
          <h3
            style={{
              color: "#e2e8f0",
              marginBottom: "15px",
            }}
          >
            📋 Number of Expenses
          </h3>

          <p
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#ff9696ce",
            }}
          >
            {expenses.length}
          </p>
        </div>

        <div className="card">
          <h3
            style={{
              color: "#e2e8f0",
              marginBottom: "15px",
            }}
          >
            🏷 Categories Used
          </h3>

          <p
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#60a5fa",
            }}
          >
            {categories.size}
          </p>
        </div>
        <div className="card">
          <h3
            style={{
              color: "#e2e8f0",
              marginBottom: "15px",
            }}
          >
            🎯 Remaining Budget
          </h3>

          <p
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#22c55e",
            }}
          >
            ₹{remainingBudget}
          </p>
        </div>
        <div className="card">
          <h3
            style={{
              color: "#e2e8f0",
              marginBottom: "15px",
            }}
          >
            ❤️ Financial Health
          </h3>

          <p
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#a855f7",
            }}
          >
            {healthScore}/100
          </p>

          <p
          style={{
            display: "inline-block",

            background:
              healthStatus === "Excellent"
                ? "rgba(34,197,94,0.2)"
                : healthStatus === "Good"
                ? "rgba(59,130,246,0.2)"
                : "rgba(239,68,68,0.2)",

            color:
              healthStatus === "Excellent"
                ? "#22c55e"
                : healthStatus === "Good"
                ? "#60a5fa"
                : "#ef4444",

            padding: "6px 12px",

            borderRadius: "20px",

            fontWeight: "600",

            marginTop: "10px",
          }}
        >
          {healthStatus}
        </p>
        </div>
  </div>
<div
 style={{
  marginTop: "40px",

  width: "650px",

  marginLeft: "auto",
  marginRight: "auto",

  background:
    "linear-gradient(135deg,#2563eb,#3b82f6,#60a5fa)",

  borderRadius: "30px",

  padding: "30px",

  color: "white",

  boxShadow:
    "0 15px 40px rgba(37,99,235,0.3)",

  backdropFilter: "blur(20px)",
}}
>
  <h2
    style={{
      marginBottom: "25px",
      fontSize: "32px",
      textAlign: "center",
      fontWeight: "700",
      fontFamily: "Poppins, sans-serif",
      color: "#000000d2"
 
    }}
  >
    🤖 AI Recommendation
  </h2>

  <p
    style={{
      fontSize: "18px",
      marginBottom: "12px",
    }}
  >
    💡 {insight}
  </p>

  <p
    style={{
      fontFamily: "'Segoe UI', sans-serif",
      fontSize: "18px",
      lineHeight: "1.6",
      marginBottom: "12px",
    }}
  >
    🎯 You still have ₹{remainingBudget} remaining in your budget.
  </p>

  <p
  style={{
    fontFamily: "'Segoe UI', sans-serif",
    fontSize: "18px",
    lineHeight: "1.6",
    marginTop: "10px",
  }}
>
  ❤️ Financial Health: {healthStatus}
</p>
</div>
      </div>
);
}
export default Dashboard;