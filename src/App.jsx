import { useRoutes } from 'react-router-dom'
import { supabase } from './client'
import './App.css'
import ShowCreators from './pages/ShowCreators'
import ViewCreator from './pages/ViewCreator'
import EditCreator from './pages/EditCreator'
import AddCreator from './pages/AddCreator'

function App() {
  const routes = useRoutes([
    { path: '/', element: <ShowCreators /> },
    { path: '/creators', element: <ShowCreators /> },
    { path: '/creators/:id', element: <ViewCreator /> },
    { path: '/creators/:id/edit', element: <EditCreator /> },
    { path: '/creators/add', element: <AddCreator /> }
  ])

  return (
    <div className="App">
      {routes}
    </div>
  )
}

export default App
