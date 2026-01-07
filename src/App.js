// // import logo from './logo.svg';
// // import './App.css';
// // import { BrowserRouter,Route,Routes } from 'react-router-dom';
// // import Dashboard from './components/Dashboard';
// // import Login from './components/Login';
// // import AuthProvider from './context/AuthContext';


// // function App() {
// // return (
// //     <AuthProvider>
// //       <BrowserRouter>
// //         <Routes>
// //           <Route path="/" element={<Login />} />
// //           <Route path="/dashboard" element={<Dashboard />} />
// //         </Routes>
// //       </BrowserRouter>
// //     </AuthProvider>
// //   );
// // };

// // export default App;
// // // // // --------------------------------------------------------------------------------------------------

// // // // // import React, { useContext } from 'react';
// // // // // import AuthProvider, { AuthContext } from './context/AuthContext';
// // // // // import AppNavBar from './components/AppNavBar';

// // // // // const AppContent = () => {
// // // // //   const { isLoggedIn, user, login, logout } = useContext(AuthContext);

// // // // //   return (
// // // // //     <AppNavBar
// // // // //       isLoggedIn={isLoggedIn}
// // // // //       user={user}
// // // // //       login={login}
// // // // //       logout={logout}
// // // // //     />
// // // // //   );
// // // // // };

// // // // // const App = () => {
// // // // //   return (
// // // // //     <AuthProvider>
// // // // //       <AppContent />
// // // // //     </AuthProvider>
// // // // //   );
// // // // // };

// // // // // export default App;
// // // // // -----------------------------------------------------------------------------------------------------
// // // // import React, { useContext } from 'react';
// // // // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // // // import AuthProvider, { AuthContext } from './context/AuthContext';
// // // // import Login from './pages/Login';
// // // // import Dashboard from './pages/Dashboard';
// // // // import ProtectedRoute from './components/ProtectedRoute';
// // // // import AppNavbar from './components/AppNavBar';

// // // // const Layout = () => {
// // // //   const auth = useContext(AuthContext);

// // // //   return (
// // // //     <>
// // // //       <AppNavBar {...auth} />

// // // //       <Routes>
       
// // // //         <Route path="/" element={<Navigate to="/login" />} />

// // // //         <Route path="/login" element={<Login />} />

// // // //         <Route
// // // //           path="/dashboard"
// // // //           element={
// // // //             <ProtectedRoute>
// // // //               <Dashboard />
// // // //             </ProtectedRoute>
// // // //           }
// // // //         />
// // // //       </Routes>
// // // //     </>
// // // //   );
// // // // };

// // // // const App = () => (
// // // //   <AuthProvider>
// // // //     <BrowserRouter>
// // // //       <Layout />
// // // //     </BrowserRouter>
// // // //   </AuthProvider>
// // // // );

// // // // export default App;


// // // // import React, { useContext } from 'react';
// // // // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// // // // import { AuthProvider } from "./context/AuthContext";

// // // // import Login from './components/Login';
// // // // import ProtectedRoute from './components/ProtectedRoute';
// // // // import AppNavBar from './components/AppNavBar';
// // // // import Dashboard from './components/Dashboard';
// // // // import Profile from './pages/Profile';
// // // // import Settings from './pages/Settings';

// // // // const Layout = () => {
// // // //   const auth = useContext(AuthContext);

// // // //   return (
// // // //     <>
// // // //       <AppNavBar {...auth} />

// // // //       <Routes>
// // // //         <Route path="/" element={<Navigate to="/login" />} />
// // // //         <Route path="/login" element={<Login />} />

// // // //         {/* Protected Dashboard */}
// // // //         <Route
// // // //           path="/dashboard"
// // // //           element={
// // // //             <ProtectedRoute>
// // // //               <Dashboard user={auth.user} />
// // // //             </ProtectedRoute>
// // // //           }
// // // //         >
// // // //           <Route
// // // //             path="profile"
// // // //             element={<Profile user={auth.user} />}
// // // //           />
// // // //           <Route
// // // //             path="settings"
// // // //             element={<Settings user={auth.user} />}
// // // //           />
// // // //         </Route>
// // // //       </Routes>
// // // //     </>
// // // //   );
// // // // };

// // // // const App = () => (
// // // //   <AuthProvider>
// // // //     <BrowserRouter>
// // // //       <Layout />
// // // //     </BrowserRouter>
// // // //   </AuthProvider>
// // // // );

// // // // export default App;



// // // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// // // import Login from "./components/Login";
// // // import Dashboard from "./components/Dashboard";
// // // import ProtectedRoute from "./components/ProtectedRoute";
// // // import { AuthProvider } from "./context/AuthContext";

// // // function App() {
// // //   return (
// // //     <AuthProvider>
// // //       <BrowserRouter>
// // //         <Routes>
// // //           {/* Default route */}
// // //           <Route path="/" element={<Navigate to="/login" />} />

// // //           <Route path="/login" element={<Login />} />

// // //           <Route
// // //             path="/dashboard"
// // //             element={
// // //               <ProtectedRoute>
// // //                 <Dashboard />
// // //               </ProtectedRoute>
// // //             }
// // //           />
// // //         </Routes>
// // //       </BrowserRouter>
// // //     </AuthProvider>
// // //   );
// // // }

// // // export default App;


// import { useContext } from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import AuthProvider, { AuthContext } from "./context/AuthContext";
// import AppNavbar from "./components/AppNavbar";
// import Login from "./pages/Login";
// import DashboardLayout from "./pages/DashboardLayout";
// import Profile from "./pages/Profile";
// import Settings from "./pages/Settings";
// import ProtectedRoute from "./components/ProtectedRoute";

// const Layout = () => {
//   const auth = useContext(AuthContext);

//   return (
//     <>
//       <AppNavbar {...auth} />

//       <Routes>
//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/login" element={<Login />} />

//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <DashboardLayout />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<Profile user={auth.user} />} />
//           <Route path="profile" element={<Profile user={auth.user} />} />
//           <Route path="settings" element={<Settings user={auth.user} />} />
//         </Route>
//       </Routes>
//     </>
//   );
// };

// const App = () => {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Layout />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// };

// export default App;


import React, { useContext } from 'react';
import AuthProvider, { AuthContext } from './context/AuthContext';
import AppNavbar from './components/AppNavbar';

const AppContent = () => {
  const { isLoggedIn, user, login, logout } = useContext(AuthContext);

  return (
    <AppNavbar
      isLoggedIn={isLoggedIn}
      user={user}
      login={login}
      logout={logout}
    />
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;