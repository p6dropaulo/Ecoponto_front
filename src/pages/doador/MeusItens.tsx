import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, Trash2, Package } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { ItemDto, ItemCreateDto } from "@/types";
import { Navbar } from "@/components/Navbar";

export default function MeusItens() {
  const { user } = useAuth();
  const [itens, setItens] = useState<ItemDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ItemDto | null>(null);
  const [formData, setFormData] = useState<Omit<ItemCreateDto, 'doadorId'>>({
    material: "",
    pesoEmKg: 0,
    qtdVolume: 0,
    urlFoto: "",
    enderecoRetirada: "",
  });

  const fetchItens = async () => {
    // 1. Verificar se o usuário (doador) está logado
    if (!user || !user.id) {
      toast.error("ID do usuário não encontrado. Faça login novamente.");
      setLoading(false);
      return;
    }

    try {
      // 2. Usar o user.id (que vem do AuthResponseDto) para buscar os itens
      const response = await api.get<ItemDto[]>(`/itens/doador/${user.id}`);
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

  // SUBSTITUA A FUNÇÃO ANTIGA POR ESTA:
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Verificar se o usuário (doador) está logado
    if (!user || !user.id) {
      toast.error("ID do usuário não encontrado. Faça login novamente.");
      return;
    }

    // 2. Criar o payload completo, "adicionando manualmente" o doadorId
    const payload: ItemCreateDto = {
      ...formData,
      doadorId: user.id // <-- O 'id' do usuário logado
    };

    try {
      if (editingItem) {
        // Na edição, o DTO é o mesmo, mas o endpoint é PUT
        await api.put(`/itens/${editingItem.id}`, payload);
        toast.success("Item atualizado com sucesso!");
      } else {
        // Na criação, usamos o payload completo
        await api.post("/itens", payload);
        toast.success("Item criado com sucesso!");
      }

      setDialogOpen(false);
      setEditingItem(null);
      // Limpar o formulário com os campos corretos
      setFormData({ material: "", pesoEmKg: 0, qtdVolume: 0, urlFoto: "", enderecoRetirada: "" });
      fetchItens(); // Recarregar a lista

    } catch (error: any) {
      toast.error(error.response?.data?.message || "Erro ao salvar item");
    }
  };

  const handleEdit = (item: ItemDto) => {
    setEditingItem(item);
    setFormData({
      material: item.material,
      pesoEmKg: item.pesoEmKg,
      qtdVolume: item.qtdVolume,
      urlFoto: item.urlFoto || "",
      enderecoRetirada: item.enderecoRetirada,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja deletar este item?")) return;
    try {
      await api.delete(`/itens/${id}`);
      toast.success("Item deletado com sucesso!");
      fetchItens();
    } catch (error: any) {
      toast.error("Erro ao deletar item");
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingItem(null);
    setFormData({ material: "", pesoEmKg: 0, qtdVolume: 0, urlFoto: "", enderecoRetirada: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Meus Itens</h1>
            <p className="text-muted-foreground">Gerencie os itens que você deseja doar</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleCloseDialog()}>
                <Plus className="mr-2 h-4 w-4" />
                Novo Item
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingItem ? "Editar Item" : "Novo Item"}</DialogTitle>
                <DialogDescription>
                  Preencha as informações do item que deseja doar
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="material">Material</Label>
                  <Input
                    id="material"
                    placeholder="Ex: Plástico, Vidro, Metal"
                    value={formData.material}
                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pesoEmKg">Peso (Kg)</Label>
                    <Input
                      id="pesoEmKg"
                      type="number"
                      min="0"
                      step="0.1"
                      value={formData.pesoEmKg}
                      onChange={(e) => setFormData({ ...formData, pesoEmKg: parseFloat(e.target.value) || 0 })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="qtdVolume">Volume (Unidades)</Label>
                    <Input
                      id="qtdVolume"
                      type="number"
                      min="0"
                      value={formData.qtdVolume}
                      onChange={(e) => setFormData({ ...formData, qtdVolume: parseInt(e.target.value) || 0 })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="enderecoRetirada">Endereço de Retirada</Label>
                  <Input
                    id="enderecoRetirada"
                    placeholder="Rua da Coleta, 123, Bairro"
                    value={formData.enderecoRetirada}
                    onChange={(e) => setFormData({ ...formData, enderecoRetirada: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="urlFoto">URL da Foto (Opcional)</Label>
                  <Input
                    id="urlFoto"
                    placeholder="https://exemplo.com/foto.png"
                    value={formData.urlFoto}
                    onChange={(e) => setFormData({ ...formData, urlFoto: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    {editingItem ? "Atualizar" : "Criar"}
                  </Button>
                  <Button type="button" variant="outline" onClick={handleCloseDialog}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Carregando...</p>
          </div>
        ) : itens.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Você ainda não cadastrou nenhum item</p>
              <p className="text-sm text-muted-foreground mt-2">Clique em "Novo Item" para começar</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itens.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{item.material}</CardTitle>
                      <CardDescription>{item.enderecoRetirada}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" onClick={() => handleEdit(item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDelete(item.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <p>Peso: <span className="font-medium text-foreground">{item.pesoEmKg} Kg</span></p>
                    <p>Volume: <span className="font-medium text-foreground">{item.qtdVolume} Unidade(s)</span></p>
                    {item.urlFoto && (
                      <p>Foto: <a href={item.urlFoto} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Ver Imagem</a></p>
                    )}
                  </div>
                  <div className="flex justify-between items-center">
                    {/* Campo Correto: */}
                    <span className={`text-xs px-2 py-1 rounded-full ${item.status === 'DISPONIVEL' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                      {item.status}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
