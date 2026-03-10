import DashboardLayout from "@/layouts/dashboard-layout";
import MainLayout from "@/layouts/main-layout";
import AboutUsPages from "@/pages/about-us-pages";
import DashboardHomePages from "@/pages/dashboard-home-pages";
import DashboardOrdersPages from "@/pages/dashboard-orders-pages";
import DashboardProductsPages from "@/pages/dashboard-products-pages";
import HomePages from "@/pages/home-pages";
import ProductsPages from "@/pages/products-pages";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            {path: "/",element: <HomePages />},
            {path: "/about-us",element: <AboutUsPages />},
            {path:"/products",element: <ProductsPages />}
        ],
    },

    {
        path: "/dashboard",
        element:<DashboardLayout />,
        children:[
            {index:true, element: <DashboardHomePages />},
            {path: "products", element: <DashboardProductsPages />},
            {path:"orders",element: <DashboardOrdersPages />}
        ]
    }
])