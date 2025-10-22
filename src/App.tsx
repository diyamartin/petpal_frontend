// src/App.tsx

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PetProvider } from "@/context/PetContext";
import { AuthProvider } from "@/context/AuthContext";
import ErrorBoundary from "@/components/ErrorBoundary";
import ProtectedRoute from "@/components/ProtectedRoute";

// --- Page Imports ---
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import Pets from "@/pages/Pets";
import PetDetail from "@/pages/PetDetail";
import AddPet from "@/pages/AddPet";
import Alerts from "@/pages/Alerts";
import Forum from "@/pages/Forum";
import Care from "@/pages/Care";
import SignIn from "@/pages/SignIn";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {" "}
      {/* You imported this, so it should wrap your app */}
      <PetProvider>
        <AuthProvider>
          <ErrorBoundary>
            <BrowserRouter>
              <Routes>
                {/* --- Public Routes --- */}
                <Route path="/" element={<Index />} />{" "}
                {/* <-- FIX: Added root path */}
                <Route path="/signin" element={<SignIn />} />
                <Route path="/pets" element={<Pets />} />
                <Route path="/pets/:id" element={<PetDetail />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/care" element={<Care />} />

                {/* --- Protected Routes --- */}
                {/* Routes nested inside here will require authentication */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/add-pet" element={<AddPet />} />
                </Route>

                {/* --- Catch-all 404 Route --- */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </ErrorBoundary>
        </AuthProvider>
      </PetProvider>
      {/* Toasters should be inside providers but outside the router */}
      <Toaster />
      <Sonner />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;