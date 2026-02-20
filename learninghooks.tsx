import { useEffect, useState, useMemo, useCallback } from "react";

function sortByArray(arr: number[]) {
  checkRender("sort array");
  return [...arr].sort((a, b) => a - b); 
}

export const LearningHooks = () => {
  const [counter, setCounter] = useState<number>(0);
  const [counter2, setCounter2] = useState<number>(0);
  
  const [myArray] = useState([5, 4, 1, 2]);

  const sortedArray = sortByArray(myArray);
  console.log(sortedArray);

  const reset = useCallback(() => {
    checkRender("useCallback (reset)");
    setCounter(0);
    setCounter2(0);
  }, []);

  const updatedCounter = useMemo(() => {
    checkRender("updatedCounter");
    return counter * 4;
  }, [counter]);

  useEffect(() => {
    checkRender("update counter 2: " + counter2);
  }, [counter2]);

  checkRender("-"); 

  return (
    <div>
      <h1>LearningHooks</h1>
      
      <button onClick={() => setCounter(counter + 1)}>
        counter {counter}
      </button>

      <button onClick={() => setCounter2(counter2 + 1)}>
        counter2 {counter2}
      </button>

      <button onClick={reset}>Reset</button>

      <p>Result (Counter * 4): {updatedCounter}</p>
      
      
      <p>Sorted Array: {sortedArray.join(", ")}</p>
    </div>
  );
};

function checkRender(label: string | number): void {
  console.log("Rendering", label);
}

export default LearningHooks;