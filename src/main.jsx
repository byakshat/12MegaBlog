import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import { Navigate, RouterProvider, createBrowserRouter } from "react-router-dom"
import App from "./App.jsx"
import "./index.css"
import store from "./store/store.js"
import { AuthLayout, Login, Signup } from "./components/index.js"
import Home from "./pages/Home.jsx"
import Post from "./pages/Post"
import MyPosts from "./pages/MyPosts"
import AddPost from "./pages/AddPost"
import EditPost from "./pages/EditPost"
import NotFound from "./pages/NotFound"

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/login",
        element: (
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        ),
      },
      {
        path: "/signup",
        element: (
          <AuthLayout authentication={false}>
            <Signup />
          </AuthLayout>
        ),
      },
      {
        path: "/my-posts",
        element: (
          <AuthLayout>
            <MyPosts />
          </AuthLayout>
        ),
      },
      { path: "/all-posts", element: <Navigate to="/my-posts" replace /> },
      {
        path: "/add-post",
        element: (
          <AuthLayout>
            <AddPost />
          </AuthLayout>
        ),
      },
      {
        path: "/edit-post/:slug",
        element: (
          <AuthLayout>
            <EditPost />
          </AuthLayout>
        ),
      },
      { path: "/post/:slug", element: <Post /> },
      { path: "*", element: <NotFound /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
)
