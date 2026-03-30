import { Suspense } from 'react'
import './App.css'
import Bottles from './components/bottles/Bottles'
const bottlesPromise = fetch('./bottles.json').then(res => res.json());

function App() {
  
  return (
    <>
      <h1>Buying Awesome Water Bottles</h1>
      <Suspense fallback={<h3>Loading...</h3>}>
      
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
