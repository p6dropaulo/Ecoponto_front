export type TipoUsuario = "DOADOR" | "ASSOCIACAO";

export interface LoginDto {
  email: string;
  senha: string;
}

export interface AuthResponseDto {
  id: number;
  token: string;
  tipo: string;
  nome: string;
  email: string;
  tipoUsuario: TipoUsuario;
}

export interface UsuarioCreateDto {
  nome: string;
  email: string;
  senha: string;
  cpf: string;
  telefone: string;
  tipoUsuario: "DOADOR";
}

export interface AssociacaoCreateDto {
  name: string;
  cnpj: string;
  email: string;
  senha: string;
  phone: string;
  address: string;
}

export interface DoadorDto {
  id: number;
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
}

export interface DoadorCreateDto {
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
}

export interface AssociacaoDto {
  id: number;
  name: string;
  cnpj: string;
  email: string;
  phone: string;
  address: string;
}

export interface ItemDto {
  id: number;
  material: string;
  pesoEmKg: number;
  qtdVolume: number;
  urlFoto: string;
  enderecoRetirada: string;
  doadorId: number;
  status: string; // "DISPONIVEL", "COLETADO", etc.
  dataRegistro: string; // (TypeScript vai tratar LocalDateTime como string)
}

export interface ItemCreateDto {
  material: string;
  pesoEmKg: number;
  qtdVolume: number;
  urlFoto?: string; // (Opcional, pois não é 'NotBlank' no backend)
  enderecoRetirada: string;
  doadorId: number; // Vamos adicionar isso manualmente no submit
}
