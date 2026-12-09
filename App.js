
import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./src/components/Header";
import Body from "./src/components/Body";
import Footer from "./src/components/Footer";
import About from "./src/components/About";
import Contact from "./src/components/Contact";
import Error from "./src/components/Error";
import Cart from "./src/components/Cart";
import RestaurantMenu from "./src/components/RestaurantMenu";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";


 const AppLayout = () => {
    return(
        <div className="app">
            <Header />
            <Outlet />
            <Footer />
            </div>
    )
}

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        errorElement: <Error />,
        children: [
    {
        path: "/",
        element: <Body />,
        errorElement: <Error />,
    },
    {
        path: "/about",
        element: <About />,
        errorElement: <Error />,
    },
    {
        path: "/contact",
        element: <Contact />,
        errorElement: <Error />,
    },
    {
        path: "/cart",
        element: <Cart />,
        errorElement: <Error />,
    },
    {
        path: "/restaurant/:id",
        element: <RestaurantMenu />,
        errorElement: <Error />,
    }
        ]
    },
   
]);



  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(<RouterProvider router={appRouter} />);



