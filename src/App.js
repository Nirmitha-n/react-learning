import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [name, setName] = useState("Nirmitha");
  const [age, setAge] = useState(22);
  return (
    <div className="App">
      <header>
       
       <h2>Age: {age}</h2>
       <button onClick ={() => setAge(age + 1)}>
        Increment Age
        </button>
        <button onClick ={() => setName("Nisarga")}>
        Change Name
        </button>

        <h1>Name: {name}</h1>



      </header>

    </div>
  );
}

export default App;
