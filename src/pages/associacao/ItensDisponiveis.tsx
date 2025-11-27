import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Check } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { ItemDto } from "@/types";
import { Navbar } from "@/components/Navbar";

export default function ItensDisponiveis() {
  const { user } = useAuth();
  const [itens, setItens] = useState<ItemDto[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchItens = async () => {
    try {
      const response = await api.get<ItemDto[]>("/associacoes/itens-disponiveis");
      setItens(response.data);
    } catch (error: any) {
      toast.error("Erro ao carregar itens");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItens();
  }, []);

  const handleColetar = async (itemId: number) => {
    // 1. Verificar se o usuário (associação) está logado e tem o ID
    if (!user || !user.id) {
      toast.error("ID da associação não encontrado. Faça login novamente.");
      return;
    }

    // 2. Usar o user.id (que é o ID da associação)
    const associacaoId = user.id;

    try {
      await api.post(`/associacoes/${associacaoId}/coletar/${itemId}`);
      toast.success("Item coletado com sucesso!");
      fetchItens(); // Recarregar a lista
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Erro ao coletar item");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Itens Disponíveis para Coleta</h1>
          <p className="text-muted-foreground">Escolha os itens que deseja coletar</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Carregando...</p>
          </div>
        ) : itens.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Não há itens disponíveis no momento</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itens.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow flex flex-col">
                <CardHeader>
                  <CardTitle className="text-lg">{item.material}</CardTitle>
                  <CardDescription>{item.enderecoRetirada}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                  {/* Informações do Item */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Peso (Kg):</span>
                      <span className="font-medium text-primary">{item.pesoEmKg}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Volume (Unid.):</span>
                      <span className="font-medium text-primary">{item.qtdVolume}</span>
                    </div>
                  </div>

                  {/* Botão de Coleta */}
                  <Button
                    className="w-full"
                    onClick={() => handleColetar(item.id)}
                  >
                    <Check className="mr-2 h-4 w-4" />
                    Coletar Item
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
