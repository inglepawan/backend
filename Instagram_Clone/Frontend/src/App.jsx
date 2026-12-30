import { RouterProvider } from "react-router"
import AppRoutes from "./AppRoutes"
import './index.css'
import { AuthProvider } from "./features/auth/auth.context.jsx"

function App() {

  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
