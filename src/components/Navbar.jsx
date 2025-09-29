import { Menu } from "antd";
import { Link, useLocation } from "react-router-dom";
import {
  SmileOutlined,
  CloudOutlined,
  FundOutlined,
  DogOutlined,
} from "@ant-design/icons";

export default function Navbar() {
  const location = useLocation();

  const selectedKey = (() => {
    if (location.pathname === "/") return "1";
    if (location.pathname === "/weather") return "2";
    if (location.pathname === "/jokes") return "3";
    if (location.pathname === "/crypto") return "4";
  })();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        background: "#fff",
        borderBottom: "1px solid #eee",
      }}
    >
      <div
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          color: "#1677ff",
          marginRight: "40px",
        }}
      >
        <Link to="/" style={{ color: "#1677ff" }}>
          🌐 My API Project
        </Link>
      </div>

      <Menu
        mode="horizontal"
        selectedKeys={[selectedKey]}
        style={{ flex: 1, background: "transparent", borderBottom: "none" }}
      >
        <Menu.Item key="1" icon={<DogOutlined />}>
          <Link to="/">Dogs</Link>
        </Menu.Item>
        <Menu.Item key="2" icon={<CloudOutlined />}>
          <Link to="/weather">Weather</Link>
        </Menu.Item>
        <Menu.Item key="3" icon={<SmileOutlined />}>
          <Link to="/jokes">Jokes</Link>
        </Menu.Item>
        <Menu.Item key="4" icon={<FundOutlined />}>
          <Link to="/crypto">Crypto</Link>
        </Menu.Item>
      </Menu>
    </div>
  );
}
