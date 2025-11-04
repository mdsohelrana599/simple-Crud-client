import "./App.css";
import Users from "./Components/Users";

const userspromise = fetch('http://localhost:3000/users').then(res => res.json())
function App() {
  return (
    <>
      <h1> simple-Crud</h1>
      <Users userspromise={userspromise}></Users>
    </>
  );
}

export default App;
