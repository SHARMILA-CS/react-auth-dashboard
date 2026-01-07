// import React from 'react';

// const Profile = ({ user }) => {
//   return (
//     <>
//       <h3>Profile</h3>
//       <p>Name: {user.name}</p>
//     </>
//   );
// };

// export default Profile;


import { useEffect, useState } from "react";
import { Card, Spinner } from "react-bootstrap";

const Profile = ({ user }) => {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setProfile({
        email: "abc@gmail.com",
        department: "CSE",
        year: "3rd Year",
      });
      setLoading(false);
    }, 1500);
  }, []);

  if (!user || loading) {
    return <Spinner animation="border" />;
  }

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{user.name}</Card.Title>
        <Card.Text>Email: {profile.email}</Card.Text>
        <Card.Text>Department: {profile.department}</Card.Text>
        <Card.Text>Year: {profile.year}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Profile;
