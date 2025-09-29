import { useEffect, useState } from "react";
import { Card, Spin } from "antd";

export default function Dogs() {
  const [dog, setDog] = useState(null);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random")
      .then((res) => res.json())
      .then((data) => setDog(data.message));
  }, []);

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {dog ? (
        <Card title="Random Dog" style={{ width: 400 }}>
          <img src={dog} alt="dog" style={{ width: "100%" }} />
        </Card>
      ) : (
        <Spin size="large" />
      )}
    </div>
  );
}
