import { useEffect, useState } from "react";
import { Table, Tag, Spin } from "antd";

export default function Crypto() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1"
    )
      .then((res) => res.json())
      .then((data) => setCoins(data))
      .catch(() => setCoins([]));
  }, []);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <img src={record.image} alt={record.name} width={24} height={24} />
          {record.name}
        </div>
      ),
    },
    {
      title: "Price (USD)",
      dataIndex: "current_price",
      align: "right",
      render: (val) => `$${val}`,
    },
    {
      title: "Change 24h",
      dataIndex: "price_change_percentage_24h",
      align: "right",
      render: (val) => (
        <Tag color={val > 0 ? "green" : "red"}>{val.toFixed(2)}%</Tag>
      ),
    },
  ];

  return (
    <div style={{ marginTop: 50 }}>
      {coins.length ? (
        <Table
          dataSource={coins}
          columns={columns}
          rowKey="id"
          pagination={false}
          bordered
        />
      ) : (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Spin size="large" />
        </div>
      )}
    </div>
  );
}
