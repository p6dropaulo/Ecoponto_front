import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "./ui/button";
import { Leaf, LogOut, User, Package } from "lucide-react";

export const Navbar = () => {
  const { isAuthenticated, user, logout, isDoador, isAssociacao } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="border-b border-border bg-card shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary hover:opacity-80 transition-opacity">
            <Leaf className="h-8 w-8" />
            <span>Ecoponto</span>
          </Link>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">
                  Olá, <span className="font-semibold text-foreground">{user?.nome}</span>
                </span>
                
                {isDoador && (
                  <>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to="/doador/meus-itens">
                        <Package className="mr-2 h-4 w-4" />
                        Meus Itens
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to="/doador/perfil">
                        <User className="mr-2 h-4 w-4" />
                        Perfil
                      </Link>
                    </Button>
                  </>
                )}

                {isAssociacao && (
                  <>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to="/associacao/itens-disponiveis">
                        <Package className="mr-2 h-4 w-4" />
                        Itens Disponíveis
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to="/associacao/perfil">
                        <User className="mr-2 h-4 w-4" />
                        Perfil
                      </Link>
                    </Button>
                  </>
                )}

                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/login">Entrar</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/registrar-doador">Cadastrar</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
