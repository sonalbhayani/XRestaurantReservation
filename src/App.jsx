import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Search from "./pages/Search";
import SwiperSection from "./componets/SwiperSection";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path:"/search",
    element: <Search/>,
  }
  // {
  //   path:"/",
  //   element:<SwiperSection/>
  // }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
