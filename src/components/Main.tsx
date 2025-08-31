import { Route, Routes } from "react-router-dom"
import { About, Cars, Home } from "../pages"

const Main = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />
      <Route
        path="about"
        element={<About />}
      />
      <Route
        path="cars"
        element={<Cars />}
      />
    </Routes>
  )
}

export default Main