import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Search from "./pages/Search";
import MyBooking from "./pages/MyBooking";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path:"/search",
    element: <Search/>,
  },
  {
    path:"/my-bookings",
    element: <MyBooking/>
  }
  
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
