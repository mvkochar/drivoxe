import { Route, Routes } from "react-router-dom"
import { About, Cars, Faqs, Home } from "../pages"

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
      <Route
        path="faqs"
        element={<Faqs />}
      />
    </Routes>
  )
}

export default Main