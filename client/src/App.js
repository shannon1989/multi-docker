import logo from "./logo.svg";
import "./App.css";
import Fib from "./Fib";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1 className="App-title">Welcome to Fib Calculator</h1>
      </header>
      <div>
        <Fib />
      </div>
    </div>
  );
}

export default App;
