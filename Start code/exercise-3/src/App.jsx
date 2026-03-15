import { useState } from "react";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);

  function onA(e) {
    setA(e.target.value);
  }

  function onB(e) {
    setB(e.target.value);
  }

  function handleCompute() {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult("A and B shall be numbers!");
      setIsError(true);
    } else {
      setResult(numA + numB);
      setIsError(false);
    }
  }

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#c9a8e8",
      fontFamily: "sans-serif",
    },
    card: {
      backgroundColor: "#1a0a2e",
      borderRadius: "12px",
      padding: "32px 28px",
      width: "340px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    },
    title: {
      color: "#c084fc",
      textAlign: "center",
      letterSpacing: "3px",
      fontSize: "18px",
      fontWeight: "bold",
      marginBottom: "28px",
    },
    label: {
      display: "block",
      color: "#a78bca",
      fontSize: "12px",
      marginBottom: "4px",
      marginTop: "16px",
    },
    input: {
      width: "100%",
      backgroundColor: "#2d1b4e",
      border: "none",
      borderRadius: "6px",
      padding: "10px 12px",
      color: "#e2d4f0",
      fontSize: "15px",
      boxSizing: "border-box",
      outline: "none",
    },
    resultInput: (error) => ({
      width: "100%",
      backgroundColor: "#2d1b4e",
      border: error ? "1px solid #ef4444" : "none",
      borderRadius: "6px",
      padding: "10px 12px",
      color: error ? "#ef4444" : "#e2d4f0",
      fontSize: "15px",
      boxSizing: "border-box",
      outline: "none",
    }),
    button: {
      display: "block",
      margin: "28px auto 0",
      backgroundColor: "#7c3aed",
      color: "white",
      border: "none",
      borderRadius: "8px",
      padding: "10px 32px",
      fontSize: "14px",
      fontWeight: "bold",
      letterSpacing: "1px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>CALCULATOR</h1>

        <label style={styles.label}>A =</label>
        <input style={styles.input} onKeyUp={onA} />

        <label style={styles.label}>B =</label>
        <input style={styles.input} onKeyUp={onB} />

        <label style={styles.label}>A + B =</label>
        <input
          style={styles.resultInput(isError)}
          disabled
          value={result}
          placeholder={isError ? result : ""}
        />

        <button style={styles.button} onClick={handleCompute}>
          Compute
        </button>
      </div>
    </div>
  );
}

export default App;