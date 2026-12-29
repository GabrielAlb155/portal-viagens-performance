export type Destino = {
  id: number
  nome: string
  artigo: string // título da página na Wikipédia
  imagem: string // imagem reserva
  descricao: string
}

export const destinos: Destino[] = [
  {
    id: 1,
    nome: 'Rio de Janeiro',
    artigo: 'Rio_de_Janeiro_(Cidade)',
    imagem: '/imagens/rio.webp',
    descricao: 'Praias, montanhas e o Pão de Açúcar.'
  },
  {
    id: 2,
    nome: 'Fernando de Noronha',
    artigo: 'Fernando_de_Noronha',
    imagem: '/imagens/noronha.webp',
    descricao: 'Mar cristalino e natureza preservada.'
  },
  {
    id: 3,
    nome: 'Gramado',
    artigo: 'Gramado',
    imagem: '/imagens/gramado.webp',
    descricao: 'Clima de serra, chocolate e arquitetura europeia.'
  },
  {
    id: 4,
    nome: 'Lençóis Maranhenses',
    artigo: 'Parque_Nacional_dos_Lençóis_Maranhenses',
    imagem: '/imagens/lencois.webp',
    descricao: 'Dunas brancas e lagoas de água doce.'
  }
]