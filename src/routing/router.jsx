import Layout from "../components/Layout";
import { createBrowserRouter } from "react-router";
import Homepage from "../views/Homepage";
import Counter from "../views/Counter";
import Form from "../views/Form";
import LoadingData from "../views/LoadingData";
import LoginForm from "../views/LoginForm"
import { getAllPostsLoader, getPostByIdLoader } from "./loader";
import DetailView from "../views/DetailView";
import Register from "../views/Register";

const router = createBrowserRouter([
    {
        path: "/",
        Component:Layout,
        children: [
            {
                path: "/",
                Component: Homepage,
            },
            {
                path: "/counter",
                Component: Counter,
            },
            {
                path: "/form",
                Component: Form,
            },
            {
                path: "/posts",
                Component: LoadingData,
                loader: getAllPostsLoader
            },
            {
                path: "/post/:id",
                Component: DetailView,
                loader: getPostByIdLoader
            },
            {
                path: "/login",
                Component: LoginForm,
            },
            {
                path: "/register",
                Component: Register,
            },
        ],
    }
])



export default router;
