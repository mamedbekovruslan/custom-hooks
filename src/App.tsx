
import './App.css'
import {useFetch} from "./hooks/useFetch.js";
import {useLocalStorage} from "./hooks/useLocalStorage";
import {useHover} from "./hooks/useHoverReturn";
import {useViewportSize} from "./hooks/useViewportSize";

function App() {

    const { height, width } = useViewportSize();

  return (
    <>
        <div>
            Width: {width}, height: {height}
        </div>
    </>
  )
}

export default App
