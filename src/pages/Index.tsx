import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Recycle, Users, Package } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import heroImage from "@/assets/hero-eco.jpg";

const Index = () => {
  const { isAuthenticated, isDoador, isAssociacao } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      if (isDoador) {
        navigate("/doador/meus-itens");
      } else if (isAssociacao) {
        navigate("/associacao/itens-disponiveis");
      }
    }
  }, [isAuthenticated, isDoador, isAssociacao, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Leaf className="h-4 w-4" />
                <span>Economia Circular</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Doe, Colete e Transforme o Futuro
              </h1>
              <p className="text-xl text-muted-foreground">
                O Ecoponto conecta doadores e associações para facilitar a doação e coleta de itens, 
                promovendo sustentabilidade e economia circular.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild>
                  <Link to="/registrar-doador">Começar a Doar</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/registrar-associacao">Sou uma Associação</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Economia circular e sustentabilidade" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Como Funciona
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simples, rápido e sustentável. Três passos para transformar o mundo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="p-3 rounded-full bg-primary/10 w-fit mb-4">
                  <Package className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Cadastre Itens</CardTitle>
                <CardDescription>
                  Doadores cadastram itens que desejam doar, descrevendo detalhes e quantidade.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="p-3 rounded-full bg-primary/10 w-fit mb-4">
                  <Recycle className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Encontre Doações</CardTitle>
                <CardDescription>
                  Associações visualizam todos os itens disponíveis e escolhem o que coletar.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="p-3 rounded-full bg-primary/10 w-fit mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Conecte-se</CardTitle>
                <CardDescription>
                  A plataforma conecta doadores e associações, facilitando a economia circular.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0">
            <CardContent className="py-16 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Pronto para Fazer a Diferença?
              </h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Junte-se a nós na construção de um futuro mais sustentável. 
                Cadastre-se agora e comece a transformar o mundo.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link to="/registrar-doador">Cadastrar como Doador</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                  <Link to="/registrar-associacao">Cadastrar como Associação</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
