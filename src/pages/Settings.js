// import React from 'react';

// const Settings = ({ user }) => {
//   return (
//     <>
//       <h3>Settings</h3>
//       <p>Account settings for {user.name}</p>
//     </>
//   );
// };

// export default Settings;


const Settings = ({ user }) => {
  return (
    <>
      <h3>Settings</h3>
      <p>Settings for {user?.name}</p>
    </>
  );
};

export default Settings;
