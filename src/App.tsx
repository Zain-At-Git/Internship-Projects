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

// --- New Imports for Program Type Pages ---
import ProgramTypesPage from "./pages/ProgramTypesPage"; // Your list page for Program Types
import ProgramTypeCreatePage from "./pages/ProgramTypeCreatePage"; // Your create page for Program Types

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

              {/* Academic Subjects Routes (Existing) */}
              <Route path="/subjects" element={<SubjectsPage />} />
              <Route path="/subjects/create" element={<AcademicSubjectCreatePage />} />

              {/* Program Type Routes (Newly Integrated) */}
              {/* This path matches what the sidebar generates for "Program Type" -> /programtype */}
              <Route path="/programtype" element={<ProgramTypesPage />} />
              {/* This path is for creating a new Program Type */}
              <Route path="/programtype/create" element={<ProgramTypeCreatePage />} />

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