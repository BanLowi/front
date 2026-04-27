import { BrowserRouter, Routes, Route } from "react-router-dom"

import TaskList from "./pages/TaskList"
import AddTask from "./pages/AddTask"
import Layout from "./layout/Layout"

function App() {

  return (
    <>
      <BrowserRouter>

        <Routes>
          <Route element={<Layout />}>

            <Route path="/" element={<TaskList />} />
            <Route path="/add" element={<AddTask />} />

          </Route>
        </Routes>

      </BrowserRouter >
    </>
  )
}

export default App
