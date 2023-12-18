const api_url = process.env.REACT_APP_API_URL;

// A function to send post request to create a new employee 
// Modify the createEmployee function to accept the token as an argument
const createEmployee = async (formData, loggedInEmployeeToken) => {
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-access-token': loggedInEmployeeToken
    },
    body: JSON.stringify(formData)
  };
  console.log(requestOptions);
  const response = await fetch(`${api_url}/api/employee`, requestOptions);
  return response;
}

// // A function to send post request to create a new employee with token  
// const createEmployee = async (formData, token) => {
//   const requestOptions = {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       'x-access-token': token
//     },
//     body: JSON.stringify(formData)
//   };
//   const response = await fetch(`${api_url}/api/employee`, requestOptions);
//   return response;
// }


// Export all the functions 
const employeeService = {
  createEmployee
}
export default employeeService; 