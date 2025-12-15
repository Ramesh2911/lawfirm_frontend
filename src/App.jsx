// import React, { useState, useEffect } from "react";
// import HomePage from "./components/HomePage";
// import ClientRegistration from "./components/ClientRegistration";
// import ClientLogin from "./components/ClientLogin";
// import LawyerLogin from "./components/LawyerLogin";
// import ClientDashboard from "./components/ClientDashboard";
// import LawyerDashboard from "./components/LawyerDashboard";
// import ClientForm from "./components/ClientForm";
// import LawyerReview from "./components/LawyerReview";
// import DocumentUpload from "./components/DocumentUpload";
// import CommercialsNegotiation from "./components/CommercialsNegotiation";
// import { decryptDocument } from "./utils/encryption";
// import { setupDebugUtilities } from "./utils/debug";

// const App = () => {
//   const [stage, setStage] = useState("home");
//   const [userType, setUserType] = useState(null);
//   const [user, setUser] = useState(null);
//   const [clientDetails, setClientDetails] = useState(null);
//   const [commercials, setCommercials] = useState(null);
//   const [encryptedDocument, setEncryptedDocument] = useState(null);

//   // Set up debug utilities for development
//   useEffect(() => {
//     setupDebugUtilities();
//   }, []);

//   // Check for logged in user on component mount
//   useEffect(() => {
//     const savedUser = localStorage.getItem("currentUser");
//     if (savedUser) {
//       try {
//         const parsedUser = JSON.parse(savedUser);
//         setUser(parsedUser);
//         setUserType(parsedUser.type);

//         // Set appropriate stage based on user type
//         if (parsedUser.type === "client") {
//           setStage("client-dashboard");
//         } else if (parsedUser.type === "lawyer") {
//           setStage("lawyer-dashboard");
//         }
//       } catch (error) {
//         console.error("Error parsing user data:", error);
//         localStorage.removeItem("currentUser");
//       }
//     }
//   }, []);

//   const handleClientSubmission = (details) => {
//     setClientDetails(details);

//     // If user is already logged in, add case to their profile
//     if (user && userType === "client") {
//       // Add case to client's cases in localStorage
//       const clients = JSON.parse(localStorage.getItem("clients") || "[]");
//       const updatedClients = clients.map(client => {
//         if (client.id === user.id) {
//           return {
//             ...client,
//             cases: [
//               ...(client.cases || []),
//               {
//                 ...details,
//                 id: Date.now().toString(),
//                 submittedAt: new Date().toISOString(),
//                 status: "pending",
//                 isLoggedIn: true
//               }
//             ]
//           };
//         }
//         return client;
//       });

//       localStorage.setItem("clients", JSON.stringify(updatedClients));

//       // Navigate to client dashboard
//       setStage("client-dashboard");
//     } else {
//       // If not logged in, show the login options
//       setStage("client-auth-options");
//     }
//   };

//   const handleClientRegister = (clientUser) => {
//     setUser(clientUser);
//     setUserType("client");

//     // Save user to localStorage
//     localStorage.setItem("currentUser", JSON.stringify({
//       ...clientUser,
//       type: "client"
//     }));

//     // If there are pending client details, add them to the client's cases
//     if (clientDetails) {
//       // Add case to client's cases in localStorage
//       const clients = JSON.parse(localStorage.getItem("clients") || "[]");
//       const updatedClients = clients.map(client => {
//         if (client.id === clientUser.id) {
//           return {
//             ...client,
//             cases: [
//               ...(client.cases || []),
//               {
//                 ...clientDetails,
//                 id: Date.now().toString(),
//                 submittedAt: new Date().toISOString(),
//                 status: "pending",
//                 isLoggedIn: true
//               }
//             ]
//           };
//         }
//         return client;
//       });

//       localStorage.setItem("clients", JSON.stringify(updatedClients));
//     }

//     // Navigate to client dashboard
//     setStage("client-dashboard");
//   };

//   const handleGuestContinue = () => {
//     // Save case submission to localStorage without login
//     const pendingCases = JSON.parse(localStorage.getItem("pendingCases") || "[]");
//     const newCase = {
//       ...clientDetails,
//       id: Date.now().toString(),
//       submittedAt: new Date().toISOString(),
//       status: "pending",
//       isLoggedIn: false
//     };

//     localStorage.setItem("pendingCases", JSON.stringify([...pendingCases, newCase]));

//     // Show success message and go back to home
//     alert("Your case has been submitted successfully! Lawyers will review your case and reach out to you.");
//     setStage("home");
//   };

//   const handleClientLogin = (loginDetails) => {
//     setUser(loginDetails);
//     setUserType("client");

//     // Save user to localStorage
//     localStorage.setItem("currentUser", JSON.stringify({
//       ...loginDetails,
//       type: "client"
//     }));

//     // Navigate to client dashboard
//     setStage("client-dashboard");
//   };

//   const handleLawyerLogin = (loginDetails) => {
//     setUser(loginDetails.user);
//     setUserType("lawyer");

//     // Save user to localStorage
//     localStorage.setItem("currentUser", JSON.stringify({
//       ...loginDetails.user,
//       type: "lawyer"
//     }));

//     // Navigate to lawyer dashboard
//     setStage("lawyer-dashboard");
//   };

//   const handleLogout = () => {
//     // Clear user data
//     setUser(null);
//     setUserType(null);
//     localStorage.removeItem("currentUser");

//     // Navigate to home
//     setStage("home");
//   };

//   const handleLoginButtonClick = (type) => {
//     if (type === "client") {
//       setStage("client-login");
//     } else {
//       setStage("lawyer-login");
//     }
//   };

//   const handleCommercialShare = (commercialDetails) => {
//     setCommercials(commercialDetails);
//     setStage("commercials-negotiation");
//   };

//   const handleNegotiationComplete = (finalCommercials) => {
//     setCommercials(finalCommercials);
//     setStage("document-upload");
//   };

//   const handleDocumentUpload = (encryptedDoc) => {
//     setEncryptedDocument(encryptedDoc);
//     setStage("document-review");
//   };

//   const handleDocumentDecrypt = () => {
//     try {
//       const decryptedDocument = decryptDocument(encryptedDocument);

//       if (decryptedDocument) {
//         console.log("Decrypted Document:", decryptedDocument);
//         alert("Document successfully decrypted and verified!");
//       } else {
//         alert("Decryption failed. Please check the document.");
//       }
//     } catch (error) {
//       console.error("Decryption error:", error);
//       alert("An error occurred during decryption.");
//     }
//   };

//   const renderCurrentStage = () => {
//     switch (stage) {
//       case "home":
//         return (
//           <HomePage 
//             onClientSubmit={handleClientSubmission}
//             onLoginClick={handleLoginButtonClick}
//           />
//         );

//       case "client-auth-options":
//         return (
//           <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
//             <div className="max-w-md w-full bg-white shadow-md rounded-lg p-8 space-y-6">
//               <h2 className="text-center text-2xl font-extrabold text-primary mb-6">
//                 Continue as...
//               </h2>
//               <div className="space-y-4">
//                 <button
//                   onClick={() => setStage("client-registration")}
//                   className="w-full bg-accent text-white py-3 rounded-md hover:bg-blue-600 transition"
//                 >
//                   Register New Account
//                 </button>
//                 <button
//                   onClick={() => setStage("client-login")}
//                   className="w-full bg-primary text-white py-3 rounded-md hover:bg-gray-800 transition"
//                 >
//                   Login to Existing Account
//                 </button>
//                 <button
//                   onClick={handleGuestContinue}
//                   className="w-full bg-gray-200 text-gray-700 py-3 rounded-md hover:bg-gray-300 transition"
//                 >
//                   Continue as Guest
//                 </button>
//               </div>
//               <p className="text-sm text-gray-500 text-center mt-4">
//                 Creating an account allows you to track your case status and communicate with lawyers.
//               </p>
//             </div>
//           </div>
//         );

//       case "client-registration":
//         return (
//           <ClientRegistration 
//             onRegister={handleClientRegister}
//             onCancel={() => setStage("client-auth-options")}
//           />
//         );

//       case "client-login":
//         return (
//           <ClientLogin 
//             onLogin={handleClientLogin}
//             onRegisterClick={() => setStage("client-registration")}
//           />
//         );

//       case "lawyer-login":
//         return (
//           <LawyerLogin 
//             onLogin={handleLawyerLogin}
//           />
//         );

//       case "client-dashboard":
//         return (
//           <ClientDashboard 
//             user={user}
//             onLogout={handleLogout}
//           />
//         );

//       case "lawyer-dashboard":
//         return (
//           <LawyerDashboard 
//             user={user}
//             onLogout={handleLogout}
//           />
//         );

//       case "client-form":
//         return <ClientForm onSubmit={handleClientSubmission} />;

//       case "lawyer-review":
//         return (
//           <LawyerReview
//             clientDetails={clientDetails}
//             user={user}
//             onCommercialShare={handleCommercialShare}
//             onDocumentRequest={() => setStage("document-upload")}
//           />
//         );

//       case "commercials-negotiation":
//         return (
//           <CommercialsNegotiation
//             initialCommercials={commercials}
//             onNegotiationComplete={handleNegotiationComplete}
//           />
//         );

//       case "document-upload":
//         return <DocumentUpload onDocumentUpload={handleDocumentUpload} />;

//       case "document-review":
//         return (
//           <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
//             <div className="max-w-md w-full bg-white shadow-md rounded-lg p-8 space-y-6">
//               <h2 className="text-center text-2xl font-bold text-primary mb-4">
//                 Encrypted Document Received
//               </h2>
//               <div className="bg-gray-50 p-4 rounded-md text-center">
//                 <p className="mb-4 text-gray-600">
//                   An encrypted document has been uploaded. Click below to
//                   decrypt and review.
//                 </p>
//                 <button
//                   onClick={handleDocumentDecrypt}
//                   className="w-full bg-accent text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300"
//                 >
//                   Decrypt Document
//                 </button>
//               </div>
//             </div>
//           </div>
//         );

//       default:
//         return <HomePage onClientSubmit={handleClientSubmission} />;
//     }
//   };

//   return <div className="App">{renderCurrentStage()}</div>;
// };

// export default App;


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import Layouts from "./components/layouts/Layout";
//import ClientDashboard from "./components/ClientDashboard";
import CasePage from "./pages/case/CasePage";
import ClientLogin from "./components/ClientLogin";
import Dashboard from "./pages/dashboard/Dashboard";

function App() {

  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };
 
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <ClientLogin onLogin={handleLogin} />
            )
          }
        />
       
        <Route element={<Layouts user={user} onLogout={handleLogout} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/case" element={<CasePage />} />
        </Route>
       
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

