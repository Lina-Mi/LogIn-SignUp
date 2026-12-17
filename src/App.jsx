import { Routes, Route } from "react-router-dom";
import { FormPage } from "./pages/FormPage/FormPage";
import { LoginPage } from "./pages/LoginPage/LoginPage";
import { TableRequestsPage } from "./pages/TableRequestsPage/TableRequestsPage";
import './App.css';

export const App = () => {
  return (
    <div className="App">
      <Routes>
          <Route path="/" element={<FormPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/requests" element={<TableRequestsPage />} />
      </Routes>
    </div>
  );
};