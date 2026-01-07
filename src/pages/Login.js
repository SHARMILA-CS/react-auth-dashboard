// // import React, { useContext } from 'react'
// // import { AuthContext } from '../context/AuthContext';
// // import { useNavigate } from 'react-router-dom';

// // const Login = () => {
// //     const {login}=useContext(AuthContext);
// //     const navigate=useNavigate();
// //     const handleLogin=()=>{
// //         login("Sharmi"); //Set user
// //         navigate("/dashboard");//Redirect to Dashboard
// //     };


// // return (
// //     <div>
// //         <h3>Login Page</h3>
// //         <button onClick={handleLogin}>Login</button>
// //     </div>
// // )
// // }

// // export default Login
// // ----------------------------------------------------------------------------------------





// import React, { useState, useContext } from "react";
// import { Form, Button, Alert } from "react-bootstrap";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     if (!email || !password) {
//       setError("Email and Password are required");
//       return;
//     }

//     login(email); // Set authenticated user
//     navigate("/dashboard");
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "100px auto" }}>
//       <h3 className="mb-3">Login Page</h3>

//       {error && <Alert variant="danger">{error}</Alert>}

//       <Form>
//         <Form.Group className="mb-3">
//           <Form.Label>Email</Form.Label>
//           <Form.Control
//             type="email"
//             placeholder="Enter email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </Form.Group>

//         <Form.Group className="mb-3">
//           <Form.Label>Password</Form.Label>
//           <Form.Control
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </Form.Group>

//         <Button variant="primary" disabled={!email || !password} onClick={handleLogin}>
//           Login
//         </Button>
//       </Form>
//     </div>
//   );
// };

// export default Login;
// // --------------------------------------------------------------------------------------------------



import { useState, useContext } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      setError(true);
      return;
    }
    login();
    navigate("/dashboard");
  };

  return (
    <Container style={{ maxWidth: "400px" }} className="mt-5">
      <h3>Login</h3>

      {error && <Alert variant="danger">All fields required</Alert>}

      <Form>
        <Form.Control
          className="mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Form.Control
          className="mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          className="w-100"
          disabled={!email || !password}
          onClick={handleLogin}
        >
          Login
        </Button>
      </Form>
    </Container>
  );
};

export default Login;
