import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import { store } from './store/store';
import { TranslationProvider } from './contexts/TranslationContext';
import Login from "./pages/LoginPage/Login.tsx";
import Dashboard from "./pages/DashboardPage/Dashboard.tsx";

import SubjectsPage from "./pages/SubjectPage/SubjectsPage.tsx";
import AcademicSubjectCreatePage from "./pages/SubjectPage/AcademicSubjectCreatePage.tsx";
import ProgramTypesPage from "./pages/ProgramTypePage/ProgramTypesPage.tsx";
import ProgramTypeCreatePage from "./pages/ProgramTypePage/ProgramTypeCreatePage.tsx";
import AcademicProgramsPage from "./pages/AcademicProgramPage/AcademicProgramsPage.tsx";
import AcademicProgramCreatePage from "./pages/AcademicProgramPage/AcademicProgramCreatePage.tsx";
import ClassesPage from "./pages/ClassPage/ClassesPage.tsx";
import ClassCreatePage from "./pages/ClassPage/ClassCreatePage.tsx";
import AcademicSectionsPage from "./pages/AcademicSectionPage/AcademicSectionsPage.tsx";
import AcademicSectionCreatePage from "./pages/AcademicSectionPage/AcademicSectionCreatePage.tsx";

import EmployeePaymentListPage from "./pages/EmployeePaymentPage/EmployeePaymentPage.tsx";
import EmployeePaymentCreatePage from "./pages/EmployeePaymentPage/EmployeePaymentCreatePage.tsx";

import CustomerPaymentListPage from "./pages/CustomerPaymentPage/CustomerPaymentListPage.tsx";
import CreateCustomerPaymentPage from "./pages/CustomerPaymentPage/CreateCustomerPaymentPage.tsx";
import CustomerInvoiceListPage from "./pages/CustomerInvoicePage/CustomerInvoiceListPage.tsx";
import CreateCustomerInvoicePage from "./pages/CustomerInvoicePage/CreateCustomerInvoicePage.tsx";
import VendorPaymentListPage from "./pages/VendorPaymentPage/VendorPaymentListPage.tsx";
import CreateVendorPaymentPage from "./pages/VendorPaymentPage/CreateVendorPaymentPage.tsx";
import AccountGroupsPage from "./pages/AccountGroupPage/AccountGroupsPage.tsx";
import AccountGroupCreatePage from "./pages/AccountGroupPage/AccountGroupCreatePage.tsx";
import AccountNaturesPage from "./pages/AccountNaturePage/AccountNaturesPage.tsx";
import AccountNatureCreatePage from "./pages/AccountNaturePage/AccountNatureCreatePage.tsx";

import ChartOfAccountsPage from "./pages/ChartOfAccountPages/ChartOfAccountsPage.tsx";
import ChartOfAccountsCreatePage from "./pages/ChartOfAccountPages/ChartOfAccountsCreatePage.tsx";

import JournalVouchersPage from './pages/JournalVoucherPage/JournalVouchersPage.tsx';
import CreateJournalVoucherPage from './pages/JournalVoucherPage/CreateJournalVoucherPage.tsx';

import LedgerEntryListPage from './pages/LedgerEntriesPage/LedgerEntryListPage.tsx';
import LedgerEntryCreatePage from './pages/LedgerEntriesPage/LedgerEntryCreatePage.tsx';

import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFoundPage/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <Provider store={store}>
    <TranslationProvider>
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
                <Route path="/section" element={<AcademicSectionsPage />} />
                <Route path="/section/create" element={<AcademicSectionCreatePage />} />

                <Route path="/employeepayment" element={<EmployeePaymentListPage />} />
                <Route path="/employeepayment/create" element={<EmployeePaymentCreatePage />} />

                <Route path="/customerpayment" element={<CustomerPaymentListPage />} />
                <Route path="/customerpayment/create" element={<CreateCustomerPaymentPage />} />
                <Route path="/customerinvoice" element={<CustomerInvoiceListPage />} />
                <Route path="/customerinvoice/create" element={<CreateCustomerInvoicePage />} />
                <Route path="/vendorpayment" element={<VendorPaymentListPage />} />
                <Route path="/vendorpayment/create" element={<CreateVendorPaymentPage />} />
                <Route path="/accountgroup" element={<AccountGroupsPage />} />
                <Route path="/account-groups/create" element={<AccountGroupCreatePage />} />
                <Route path="/accountnature" element={<AccountNaturesPage />} />
                <Route path="/account-natures/create" element={<AccountNatureCreatePage />} />

                <Route path="/chartofaccount" element={<ChartOfAccountsPage />} />
                <Route path="/chartofaccounts/create" element={<ChartOfAccountsCreatePage />} />

                <Route path="/journalvoucher" element={<JournalVouchersPage />} />
                <Route path="/vouchers/create" element={<CreateJournalVoucherPage />} />

                <Route path="/ledgerenteries" element={<LedgerEntryListPage />} />
                <Route path="/ledgerentry/create" element={<LedgerEntryCreatePage />} />

                <Route path="/" element={<Login />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ProtectedRoute>
          </BrowserRouter>
          <Toaster />
          <Sonner />
        </TooltipProvider>
      </QueryClientProvider>
    </TranslationProvider>
  </Provider>
);

export default App;