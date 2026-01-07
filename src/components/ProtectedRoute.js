// import { useContext } from "react";
// import { Navigate } from "react-router-dom";
// import { Alert } from "react-bootstrap";
// import { AuthContext } from "../context/AuthContext";

// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated } = useContext(AuthContext);

//   if (!isAuthenticated) {
//     return (
//       <>
//         <Alert variant="danger" className="m-3">
//           Access Denied! Please login to continue.
//         </Alert>
//         <Navigate to="/login" replace />
//       </>
//     );
//   }

//   return children;
// };

// export default ProtectedRoute;


import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { Alert, Container } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useContext(AuthContext);

  if (!isLoggedIn) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">
          Access Denied! Please login first.
        </Alert>
        <Navigate to="/login" replace />
      </Container>
    );
  }

  return children;
};

export default ProtectedRoute;
