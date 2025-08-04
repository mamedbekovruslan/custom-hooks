
import './App.css'
import {useFetch} from "./hooks/useFetch.js";
import {useLocalStorage} from "./hooks/useLocalStorage";
import {useHover} from "./hooks/useHoverReturn";

function App() {

    const { hovered, ref } = useHover();

  return (
    <>
        <div ref={ref} style={{ padding: '20px', border: '1px solid #ccc' }}>
            {hovered ? 'На меня навели мышку' : 'Наведи мышкой на меня'}
        </div>
    </>
  )
}

export default App
