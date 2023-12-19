import React from 'react';

// Import the auth hook 
import { useAuth } from "../../../Contexts/AuthContext";

// Import the login form component 
import LoginForm from '../../Components/LoginForm/LoginForm';
// Import the admin menu component
import AdminMenu from "../../Components/Admin/AdminMenu/AdminMenu";
// Import the EmployeesList component 
import EmployeesList from "../../Components/Admin/EmployeesList/EmployeesList";

// Create the Employees component 
function Employees() {
  // Get the auth context 
  const { isLogged, isAdmin } = useAuth();

  // If the user is logged in and is an admin, show the employees page. 
  if (isLogged) {
    if (isAdmin) {
      return (
        // Implement the admin layout 
        <div>
          <div className="container-fluid admin-pages">
            <div className="row">
              <div className="col-md-3 admin-left-side">
                <AdminMenu />
              </div>
              <div className="col-md-9 admin-right-side">
                <EmployeesList />
              </div>
            </div>
          </div>
        </div>
      );
      // If the user is logged in but is not an admin, show the not authorized message.
    } else {
      return (
        <div>
          <h1>You are not authorized to access this page</h1>
        </div>
      );
    }
    // If the user is not logged in, show the login form.
  } else {
    return (
      <div>
        <LoginForm />
      </div>
    );
  }

}

export default Employees; 