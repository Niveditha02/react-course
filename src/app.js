import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/contact";
import Cart from "./components/Cart";
import Error from "./components/Error";
import RestaurantMenuPage from "./components/RestaurantMenuPage";
import {Provider} from "react-redux";
import appStore from "./utils/appStore";


// app will have following files
// - Header : logo, nav items
// - body : search, RestaurantContainer, restaurantCard : name, logo, rating, cuisines, delivery time, delivery time
// - Footer : Copyright, links, address, contact


const AppLayout = () => {
    return(
        <div className="app">
            <Header />
            <Outlet />
        </div>
    )
}

const AppRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children:[
        {
            path: "/",
            element: <Body />,
            errorElement: <Error />

        },
        {
        path: "/about",
        element: <About />,
        errorElement: <Error />
    },
    {
        path: "/contact",
        element: <Contact/>,
        errorElement: <Error />
    },
    {
        path: "/cart",
        element: <Cart/>,
        errorElement:<Error/>
    },
    {
        path: "/restaurant/:id",
        element: <RestaurantMenuPage />,
        errorElement: <Error />
    }
    ],
        errorElement: <Error />
    },
    
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(<AppLayout />);

root.render(
    <Provider store = {appStore}>
        <RouterProvider router={AppRouter}/>
    </Provider>
)