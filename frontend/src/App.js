// Import react 
import React from 'react';
// Import the Routes and Route components from react-router 
import { Routes, Route } from "react-router";

// Import the page components 
import Home from './markup/Pages/Home';
import Login from './markup/Pages/Login';
import AddEmployee from './markup/Pages/admin/AddEmployee';
import Unauthorized from './markup/Pages/Unauthorized';
// Import the Orders and Customers components 
import Orders from './markup/Pages/admin/Orders';
import Customers from './markup/Pages/admin/Customers';
// Import the Employees component 
import Employees from './markup/Pages/admin/Employees';

// Import the css files 
import "./assets/template_assets/css/bootstrap.css";
import "./assets/template_assets/css/style.css";
import "./assets/template_assets/css/responsive.css";
import "./assets/template_assets/css/color.css";

// Import the custom css file 
import "./assets/styles/custom.css";

// Import the Header component 
import Header from './markup/Components/Header/Header';
// Import the Footer component
import Footer from './markup/Components/Footer/Footer';

// Import the PrivateAuthRoute component 
import PrivateAuthRoute from './markup/Components/Auth/PrivateAuthRoute';

function App() {
  return (
    <div>
      {/* // Create the routes */}
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/admin/add-employee" element={<AddEmployee />} /> */}
        <Route path="/admin/add-employee"
          element={
            <PrivateAuthRoute roles={[1, 2, 3]}>
              <AddEmployee />
            </PrivateAuthRoute>
          } />
        {/* // Add the Orders Route  */}
        {/* <Route path="/admin/orders" element={<Orders />} /> */}
        <Route path="/admin/orders"
          element={
            <PrivateAuthRoute roles={[1, 2, 3]}>
              <Orders />
            </PrivateAuthRoute>
          } />
        {/* // Add the Customers Route  */}
        {/* <Route path="/admin/customers" element={<Customers />} /> */}
        {/* Set the Customers page route */}
        <Route path="/admin/customers"
          element={
            <PrivateAuthRoute roles={[2, 3]}>
              <Customers />
            </PrivateAuthRoute>
          } />
        {/* // Set the Employees page route  */}
        <Route path="/admin/employees" element={<Employees />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
