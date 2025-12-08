import Layout from "../components/Layout";
import { createBrowserRouter } from "react-router";
import Homepage from "../views/Homepage";
import Counter from "../views/Counter";
import Form from "../views/Form";
import LoadingData from "../views/LoadingData";
import { getAllPostsLoader, getPostByIdLoader } from "./loader";
import DetailView from "../views/DetailView";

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
        ],
    }
])



export default router;
