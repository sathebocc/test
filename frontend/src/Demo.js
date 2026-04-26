import React, { useEffect, useState } from "react";

function Demo() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/auth/")
      .then((response) => response.json())
      .then((result) => {
        setData(result);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, []);

  return (
    <div>
      <h1>Hello, World!</h1>
      <p>This is my first React component.</p>

      {data && (
        <div>
          <h3>Electric Meter Count: {data.electric_meter_count}</h3>
        </div>
      )}
    </div>
  );
}

export default Demo;