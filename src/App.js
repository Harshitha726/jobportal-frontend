import React from "react";
import Register from "./components/Register";
import JobList from "./components/JobList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Job Application Portal</h1>
      <Register />
      <hr />
      <JobList />
    </div>
  );
}

export default App;
