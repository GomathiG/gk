// async function fetchEmployees() {
//   try {
//     const response = await fetch('http://localhost:3000/employees')
//     const employees = await response.json(); 
//     console.log("employees:" , employees);
//     // const employees = JSON.parse(jsonArray);

//     // Iterate through the array and access the properties
//     employees.forEach(employee => {
//         console.log(`Id: ${employee.id}, Name: ${employee.employee_name}, Salary: ${employee.employee_salary}`);
//     });

//     const emps = employees.map(emp => ({
//       id: emp.id,
//       employee_name: emp.employee_name,
//       employee_salary: emp.employee_salary,
//       employee_age: emp.employee_age
//     })).sort((a, b) => a.id - b.id);

//     console.log(emps);
//     // .then(function(response){
//     //     console.log("reponse:",  response.json);
//     //     const jsonArray = await response.json(); 
//     //     console.log('Status:', response.json.result.data[0]);  
//     //     console.log('First employee:', response.data[0]);  // {id: "1", employee_name: "Tiger Nixon", ...}
//     // }).then(function(data){
//     //     console.log(data);
//     // });
    
//   } catch (error) {
//     console.error('Error:', error.message);
//   }
// }

// fetchEmployees();

exports.handler = async (event) => {
  try {
    // Step 1: Fetch employee data from API
    const response = await axios.get('http://localhost:3000/employees');
    const employees = response.data.data;
    console.log("employees:" , employees);
    // const employees = JSON.parse(jsonArray);

    // Iterate through the array and access the properties
    employees.forEach(employee => {
        console.log(`Id: ${employee.id}, Name: ${employee.employee_name}, Salary: ${employee.employee_salary}`);
    });

    const emps = employees.map(emp => ({
      id: emp.id,
      employee_name: emp.employee_name,
      employee_salary: emp.employee_salary,
      employee_age: emp.employee_age
    })).sort((a, b) => a.id - b.id);

    console.log(emps);
    // .then(function(response){
    //     console.log("reponse:",  response.json);
    //     const jsonArray = await response.json(); 
    //     console.log('Status:', response.json.result.data[0]);  
    //     console.log('First employee:', response.data[0]);  // {id: "1", employee_name: "Tiger Nixon", ...}
    // }).then(function(data){
    //     console.log(data);
    // });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}
