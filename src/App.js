import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home_component from "./components/home_component";
import About_component from "./components/about_component";
import Services_component from "./components/services_component";
import { features_loader } from "./components/loaders/features_loader";
import Features_component from "./components/features_component";
import Selected_feature_component from './components/selected_feature_component.js';
import Selected_feature_error_component from "./components/error_components/selected_feature_error_component.js";
import NotFound_component from "./components/404_component.js";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home_component />,
  },
  {
    path: 'about',
    element: <About_component />
  },
  {
    path: 'services',
    element: <Services_component />
  },
  {
    path: 'features',
    element: <Features_component />,
    loader: features_loader,
  },
  {
    path: 'features/:id',
    element: <Selected_feature_component />,
    errorElement: <Selected_feature_error_component />
  },
  {
    path: '*',
    element: <NotFound_component /> 
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App;
