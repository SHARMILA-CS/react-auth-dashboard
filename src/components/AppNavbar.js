// // import React from 'react';
// // import { Navbar, Nav, Button, Container } from 'react-bootstrap';

// // const AppNavBar = ({ isLoggedIn, user, login, logout }) => {
// //   return (
// //     <Navbar bg="dark" variant="dark">
// //       <Container>
// //         <Navbar.Brand>My App</Navbar.Brand>

// //         <Nav className="ms-auto">
// //           {!isLoggedIn ? (
// //             <Button variant="primary" onClick={login}>
// //               Login
// //             </Button>
// //           ) : (
// //             <>
// //               <Navbar.Text className="me-3">
// //                 Welcome, {user.name}
// //               </Navbar.Text>
// //               <Button variant="danger" onClick={logout}>
// //                 Logout
// //               </Button>
// //             </>
// //           )}
// //         </Nav>
// //       </Container>
// //     </Navbar>
// //   );
// // };

// // export default AppNavBar;
// // // -----------------------------------------------------------------------------------

// import { Navbar, Button, Container } from "react-bootstrap";

// const AppNavbar = ({ isLoggedIn, user, login, logout }) => {
//   return (
//     <Navbar bg="dark" variant="dark">
//       <Container>
//         <Navbar.Brand>My App</Navbar.Brand>

//         {!isLoggedIn ? (
//           <Button onClick={login}>Login</Button>
//         ) : (
//           <>
//             <span className="text-white me-3">
//               Welcome, {user?.name}
//             </span>
//             <Button variant="danger" onClick={logout}>
//               Logout
//             </Button>
//           </>
//         )}
//       </Container>
//     </Navbar>
//   );
// };

// export default AppNavbar;


import React from 'react';
import { Navbar, Nav, Button, Container } from 'react-bootstrap';

const AppNavbar = ({ isLoggedIn, user, login, logout }) => {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>My App</Navbar.Brand>

        <Nav className="ms-auto">
          {!isLoggedIn ? (
            <Button variant="success" onClick={login}>
              Login
            </Button>
          ) : (
            <>
              <Navbar.Text className="me-3">
                Welcome, {user.name}
              </Navbar.Text>
              <Button variant="danger" onClick={logout}>
                Logout
              </Button>
            </>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
