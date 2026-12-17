import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Signup from './pages/auth/Signup'
import LoginPage from './pages/auth/Login'
import ErrorPage from './pages/ErrorPage'
import FrontOffice from './components/layouts/FrontOffice'
import { AuthProvider } from './contexts/AuthContext'
import EscolherMenu from './pages/Consumidor';
import Homepage from './pages/Homepage';
import Gestor from './pages/Gestor';
import Cozinha from './pages/Cozinha';
import ProtectedRoute from './components/layouts/ProtectedRoute';
import NaoAutorizado from "./pages/NaoAutorizado";
import AuthModal from './components/AuthModal';

function App() {
  
  const routes = createBrowserRouter([
  {
    path: '/',
    errorElement: <ErrorPage />,
    element: <FrontOffice />,
    children: [
      { path: '/', element: <Homepage/>},
      { path: '/registo', element: <><Homepage/><AuthModal><Signup/></AuthModal></>},
      { path: '/login', element: <><Homepage/><AuthModal><LoginPage/></AuthModal></>},      
      { 
        element: <ProtectedRoute allowedRoles={["consumidor"]}/>,
        children: [{path: '/consumidor', element: <EscolherMenu/>}],
      },
      { 
        element: <ProtectedRoute allowedRoles={["gestor"]}/>,
        children: [{path: '/gestor', element: <Gestor/>}],        
      },
      { 
        element: <ProtectedRoute allowedRoles={["cozinheiro"]}/>,
        children: [{path: '/cozinha', element: <Cozinha/>}],
      },
      { path: "/nao-autorizado", element: <NaoAutorizado/> },
    ]
  }, 
])

  return (
   <AuthProvider>
   <RouterProvider router={routes} />
   </AuthProvider>
  )
}

export default App
