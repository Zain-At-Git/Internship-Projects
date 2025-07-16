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
import AcademicProgramCreatePage from "./pages/AcademicProgramCreatePage";

import ClassesPage from "./pages/ClassesPage";
import ClassCreatePage from "./pages/ClassCreatePage";

import DepartmentPage from "./pages/DepartmentPage";
import DepartmentCreatePage from "./pages/DepartmentCreatePage";
import GroupsPage from "./pages/GroupsPage";
import GroupsCreatePage from "./pages/GroupsCreatePage";
import DesignationPage from "./pages/DesignationPage";
import DesignationCreatePage from "./pages/DesignationCreatePage";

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
              <Route path="/programtype/create" element={<ProgramTypeCreatePage />} />

              <Route path="/academicprogram" element={<AcademicProgramsPage />} />
              <Route path="/academicprogram/create" element={<AcademicProgramCreatePage />} />

              <Route path="/class" element={<ClassesPage />} />
              <Route path="/class/create" element={<ClassCreatePage />} /> 

              <Route path="/department" element={<DepartmentPage />} />
              <Route path="/department/create" element={<DepartmentCreatePage />} />
              <Route path="/groups" element={<GroupsPage />} />
              <Route path="/groups/create" element={<GroupsCreatePage />} />
              <Route path="/designation" element={<DesignationPage />} />
              <Route path="/designation/create" element={<DesignationCreatePage />} />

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