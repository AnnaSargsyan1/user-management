import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Users } from './pages/Users.tsx'
import { AddUser } from './pages/AddUser.tsx'
import { UserDetails } from './pages/UserDetails.tsx'
import { Layout } from './layout/Layout.tsx'
import { UpdateUser } from './pages/UpdateUser.tsx'

const router = createBrowserRouter([
  {
    path: "", element: <Layout />,
    children: [
      { path: "", element: <Users /> },
      { path: "add", element: <AddUser /> },
      { path: "users/:id", element: <UserDetails /> },
      { path: "update/:id", element: <UpdateUser /> }
    ]
  }
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
