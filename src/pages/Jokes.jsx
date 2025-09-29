import { useEffect, useState } from "react";
import { Card, Spin } from "antd";

export default function Jokes() {
  const [joke, setJoke] = useState(null);

  useEffect(() => {
    fetch("https://official-joke-api.appspot.com/random_joke")
      .then((res) => res.json())
      .then((data) => setJoke(data))
      .catch(() => setJoke({ setup: "Error loading joke", punchline: "" }));
  }, []);

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 50 }}>
      {joke ? (
        <Card title="Random Joke" style={{ width: 400, textAlign: "center" }}>
          <p><b>{joke.setup}</b></p>
          <p>{joke.punchline}</p>
        </Card>
      ) : (
        <Spin size="large" />
      )}
    </div>
  );
}
