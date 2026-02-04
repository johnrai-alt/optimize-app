import React, { Suspense, useCallback,  useState } from "react"
import Counter from "./components/Counter";
import { Button } from "./components/ui/button";
import ExpensiveCalculaitons from "./components/ExpensiveCalculaitons";

const LazyComponents = React.lazy(() => import("./components/LazyComponents"))
function App() {
  const [count, setCount] = useState(0);
  const[showLazy, setShowLazy] = useState(false);
  const Increment = useCallback(() => {
  setCount((prev)=> prev+1);
},[]);

return(
  <div className="">
    <h1>React Performance oPtimization</h1>
    <Counter count={count} onIncrement={Increment}/>
    <ExpensiveCalculaitons  number={count || 1}/>
    <Button onClick={() => setShowLazy((prev) => !prev)}>
      Toggle Lazy Components
    </Button>
    {showLazy && (
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponents/>
      </Suspense>
    )}
  </div>
)
}

export default App