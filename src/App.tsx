import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import { store } from './store/store';
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SubjectsPage from "./pages/SubjectsPage";
import AcademicSubjectCreatePage from "./pages/AcademicSubjectCreatePage";

import ProgramTypesPage from "./pages/ProgramTypesPage";
import ProgramTypeCreatePage from "./pages/ProgramTypeCreatePage";

import AcademicProgramsPage from "./pages/AcademicProgramsPage";
import AcademicProgramCreatePage from "./pages/AcademicProgramCreatePage"; // <--- Import AcademicProgramCreatePage

import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <ProtectedRoute>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/admindashboard" element={<Dashboard />} />

              <Route path="/subjects" element={<SubjectsPage />} />
              <Route path="/subjects/create" element={<AcademicSubjectCreatePage />} />

              <Route path="/programtype" element={<ProgramTypesPage />} />
              {/* This path is for creating a new Program Type */}
              <Route path="/programtype/create" element={<ProgramTypeCreatePage />} />

              {/* ROUTE FOR ACADEMIC PROGRAMS LIST */}
              <Route path="/academicprogram" element={<AcademicProgramsPage />} />
              {/* NEW ROUTE FOR CREATING ACADEMIC PROGRAMS */}
              <Route path="/academicprogram/create" element={<AcademicProgramCreatePage />} /> {/* <--- Added this new route */}

              <Route path="/" element={<Login />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ProtectedRoute>
        </BrowserRouter>
        <Toaster />
        <Sonner />
      </TooltipProvider>
    </QueryClientProvider>
  </Provider>
);

export default App;