import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "antd";
import Navbar from "./components/Navbar";
import Dogs from "./pages/Dogs";
import Weather from "./pages/Weather";
import Jokes from "./pages/Jokes";
import Crypto from "./pages/Crypto";

const { Content } = Layout;

export default function App() {
  return (
    <Router>
      <Layout style={{ minHeight: "100vh" }}>
        <Navbar />
        <Content style={{ padding: "24px" }}>
          <Routes>
            <Route path="/" element={<Dogs />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/jokes" element={<Jokes />} />
            <Route path="/crypto" element={<Crypto />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  );
}
