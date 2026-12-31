import { RouterProvider } from "react-router"
import { router } from "./AppRoutes.jsx"
import './index.css'
import { AuthProvider } from "./features/auth/auth.context.jsx"

function App() {

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
