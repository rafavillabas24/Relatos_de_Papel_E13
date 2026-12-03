import "./App.css";
import { AppRouter } from "./routes/AppRouter";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <>
      <h1>Relatos de Papel</h1>
      <Navbar />
      <AppRouter />
    </>
  );
}

export default App;
