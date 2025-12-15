import { useState } from 'react'
import Header from './components/Header';
import Greeting from './components/Greeting';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Greeting name = "Abdiwali" surename = "Abdi" />
    
      <Header />
      <Header />
      
    </>
  );
}

export default App



