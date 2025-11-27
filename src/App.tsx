import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import RegisterDoador from "./pages/RegisterDoador";
import RegisterAssociacao from "./pages/RegisterAssociacao";
import MeusItens from "./pages/doador/MeusItens";
import PerfilDoador from "./pages/doador/Perfil";
import ItensDisponiveis from "./pages/associacao/ItensDisponiveis";
import PerfilAssociacao from "./pages/associacao/Perfil";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registrar-doador" element={<RegisterDoador />} />
            <Route path="/registrar-associacao" element={<RegisterAssociacao />} />
            
            {/* Rotas do Doador */}
            <Route
              path="/doador/meus-itens"
              element={
                <ProtectedRoute requiredType="DOADOR">
                  <MeusItens />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doador/perfil"
              element={
                <ProtectedRoute requiredType="DOADOR">
                  <PerfilDoador />
                </ProtectedRoute>
              }
            />
            
            {/* Rotas da Associação */}
            <Route
              path="/associacao/itens-disponiveis"
              element={
                <ProtectedRoute requiredType="ASSOCIACAO">
                  <ItensDisponiveis />
                </ProtectedRoute>
              }
            />
            <Route
              path="/associacao/perfil"
              element={
                <ProtectedRoute requiredType="ASSOCIACAO">
                  <PerfilAssociacao />
                </ProtectedRoute>
              }
            />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
