function App() {

  const sendAlert = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      alert("SOS Sent!");
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>PLASU Safety App</h1>

      <button 
        onClick={sendAlert}
        style={{
          padding: "20px",
          fontSize: "20px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "10px"
        }}
      >
        🚨 Send SOS
      </button>
    </div>
  );
}

export default App;
