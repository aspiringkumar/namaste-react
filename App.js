
import React ,{lazy , Suspense} from "react";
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
import { lazy } from "react";
//import Grocery from "./src/components/Grocery";

// Lazy load the Grocery component
// added Fallback to Suspense for better user experience while loading the component

const Grocery = lazy(() => import("./src/components/Grocery"));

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
    },
    {
        path: "/grocery",
        element: <Suspense fallback="Loading..."><Grocery /></Suspense>,
        errorElement: <Error />,
    }
        ]
    },
   
]);



  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(<RouterProvider router={appRouter} />);



