import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  useLocation,
  // ScrollRestoration,
} from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Service from "./pages/Service";
import Technology from "./pages/Technology";
import ContactUs from "./pages/ContactUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import ServiceSupportTerms from "./pages/ServiceSupportTerms";
import Disclaimer from "./pages/Disclaimer";
import Header from "./sections/Header";
import Footer from "./sections/Footer";
import { useEffect } from "react";
// import ScrollToTop from './components/ScrollToTop';
import { Toaster } from "sonner";

// const App = () => {
//   return (
//     <>
//       <Router>
//         {/* <ScrollToTop /> */}
//         <Header />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about-us" element={<AboutUs />} />
//           <Route path="/service" element={<Service />} />
//           <Route path="/technology" element={<Technology />} />
//           <Route path="/contact-us" element={<ContactUs />} />
//           <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//           <Route path="/terms-conditions" element={<TermsAndConditions />} />
//           <Route
//             path="/service-support-terms"
//             element={<ServiceSupportTerms />}
//           />
//           <Route path="/disclaimer" element={<Disclaimer />} />
//         </Routes>
//         <Footer />
//       </Router>
//     </>
//   );
// };

// ----- create a layout component that wraps your pages
const RootLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // 🚀 The Magic Trick:
    // Pushing the scroll to the next tick of the event loop (0ms - 50ms)
    // lets your animation library finish mounting the components
    // and calculating their positions before the scroll resets.
    const timer = setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }, 20); // 20ms is unnoticeable to users but a lifetime for code execution

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <Header />
      {/* ----- this is the magic component that prevent animation glitches ----- */}
      {/* <ScrollRestoration /> */}
      {/* ----- this renders the active page component ----- */}
      <Outlet />
      <Toaster
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={true}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Footer />
    </>
  );
};

// ----- define your routes using the data router required for scrollrestoration
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about-us", element: <AboutUs /> },
      { path: "/service", element: <Service /> },
      { path: "/technology", element: <Technology /> },
      { path: "/contact-us", element: <ContactUs /> },
      { path: "/privacy-policy", element: <PrivacyPolicy /> },
      { path: "/terms-conditions", element: <TermsAndConditions /> },
      { path: "/service-support-terms", element: <ServiceSupportTerms /> },
      { path: "/disclaimer", element: <Disclaimer /> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
