import React, { useState } from "react";

function App() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Posts Data</h2>

      <button onClick={fetchData}>Load Data</button>

      <ul>
        {data.slice(0, 5).map((item) => (
          <li key={item.id}>
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;