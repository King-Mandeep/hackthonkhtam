import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Communicate from "./components/Communicate";
import Contact from "./components/Contact";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import EventRegister from "./components/EventRegester";
import EventDetail from "./components/eventDetail";
import CheckIn from "./pages/checkIn";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
      </>
    ),
  },
  {
    path: "/communicate",
    element: (
      <>
        <Navbar />
        <Communicate />
      </>
    ),
  },
  {
    path: "/contact",
    element: (
      <>
        <Navbar />
        <Contact />
      </>
    ),
  },
  {
    path: "/signup",
    element: (
      <>
        <Navbar />
        <Signup />
      </>
    ),
  },
  {
    path: "/login",
    element: (
      <>
        <Navbar />
        <Login />
      </>
    ),
  },
  {path:"/eventRegister",element:(
    <>
    <Navbar/>
    <EventRegister/>
    </>
  )},
  {path:"/eventDetail/:id",element:(
    <>
   <Navbar/>
   <EventDetail></EventDetail>
    </>
  )},
  {
    path:"/checkIn",element:
      (
        <>
      <Navbar/>
        <CheckIn></CheckIn>
        </>
      )
    
  }
]);

export const App=()=>{
  return <RouterProvider router={router} />;
}


