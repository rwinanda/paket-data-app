import React from 'react'
import { createRoot } from 'react-dom/client'
import './globals.css'
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import OrderMenuPages from './app/order-menu/page'
import LoginPages from './app/login/page'
import { store } from './redux/store';
import ResultPages from './app/result/page';
import ProtectedRoute from './components/routes/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPages />
  },
  {
    element: <ProtectedRoute />, // middleware wrapper
    children: [
      { path: "/", element: <OrderMenuPages /> },
      { path: "/result", element: <ResultPages /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
)
