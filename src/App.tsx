import "./index.css";
import Header from "./components/Header";
import Countries from "./pages/Countries";

export default function App() {
  return (
    <>
      <Header />
      <Countries />
      <footer className="footer container">
        <span>© {new Date().getFullYear()} Busca tu pais</span>
        <span className="muted">React + Vite + Axios</span>
      </footer>
    </>
  );
}
