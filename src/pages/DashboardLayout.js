// import React from 'react'

// const Dashboard = () => {
//   return (
//     <div>
// <h3>This is my Dashboard Page</h3>

//     </div>
//   )
// }

// export default Dashboard



// // import React from 'react';
// // import { Container, Row, Col, ListGroup } from 'react-bootstrap';
// // import { Link, Outlet } from 'react-router-dom';

// // const DashboardLayout = ({ user }) => {
// //   return (
// //     <Container fluid>
// //       <Row>
// //         {/* Sidebar */}
// //         <Col md={3} className="bg-light vh-100">
// //           <h5 className="mt-4">Dashboard</h5>

// //           <ListGroup variant="flush">
// //             <ListGroup.Item>
// //               <Link to="profile">Profile</Link>
// //             </ListGroup.Item>
// //             <ListGroup.Item>
// //               <Link to="settings">Settings</Link>
// //             </ListGroup.Item>
// //           </ListGroup>
// //         </Col>

// //         {/* Main Content */}
// //         <Col md={9} className="p-4">
// //           <Outlet />
// //         </Col>
// //       </Row>
// //     </Container>
// //   );
// // };

// // export default DashboardLayout;


import { Container, Row, Col, ListGroup } from "react-bootstrap";
import { NavLink, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <Container fluid>
      <Row>
        <Col md={3} className="bg-light vh-100">
          <h5 className="mt-4">Dashboard</h5>

          <ListGroup variant="flush">
            <ListGroup.Item>
              <NavLink to="profile">Profile</NavLink>
            </ListGroup.Item>
            <ListGroup.Item>
              <NavLink to="settings">Settings</NavLink>
            </ListGroup.Item>
          </ListGroup>
        </Col>

        <Col md={9} className="p-4">
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardLayout;
