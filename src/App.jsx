import { BrowserRouter, Routes, Route } from "react-router-dom"

import TaskList from "./pages/TaskList"
import AddTask from "./pages/AddTask"
import Layout from "./layout/Layout"

import { GlobalProvider } from "./context/GlobalContext"

function App() {

  return (
    <>
      <GlobalProvider>
        <BrowserRouter>

          <Routes>
            <Route element={<Layout />}>

              <Route path="/" element={<TaskList />} />
              <Route path="/add" element={<AddTask />} />

            </Route>
          </Routes>

        </BrowserRouter >
      </GlobalProvider>
    </>
  )
}

export default App
