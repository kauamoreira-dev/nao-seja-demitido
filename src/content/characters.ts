import type { CharacterId } from '../engine/types'

export interface Character {
  id: CharacterId
  name: string
  role: string
  catchphrase: string
  bio: string
}

export const CHARACTERS: Record<CharacterId, Character> = {
  // Protagonistas: você, em cada profissão.
  'heroi-programador': { id: 'heroi-programador', name: 'Você', role: 'Programador(a)', catchphrase: 'Primeiro dia. Bora.', bio: 'Recém-contratado(a).' },
  'heroi-garcom': { id: 'heroi-garcom', name: 'Você', role: 'Garçom/garçonete', catchphrase: 'Primeiro dia. Bora.', bio: 'Recém-contratado(a).' },
  'heroi-caixa': { id: 'heroi-caixa', name: 'Você', role: 'Operador(a) de caixa', catchphrase: 'Primeiro dia. Bora.', bio: 'Recém-contratado(a).' },

  // Programador — Sinergia Digital S.A.
  roberto: {
    id: 'roberto',
    name: 'Roberto',
    role: 'Chefe',
    catchphrase: 'Isso não fica pronto até sexta?',
    bio: 'Gerente de projetos há 19 anos. Mede o tempo em sextas-feiras e a paciência em segundos.',
  },
  marcelo: {
    id: 'marcelo',
    name: 'Marcelo',
    role: 'Cliente',
    catchphrase: 'É exatamente isso que eu quero, mas diferente.',
    bio: 'Dono da Padaria Estrela. Tem muitas ideias, todas ao mesmo tempo, e nenhuma por escrito.',
  },
  julia: {
    id: 'julia',
    name: 'Júlia',
    role: 'Colega',
    catchphrase: 'Antes de escrever código, escreve a pergunta.',
    bio: 'Desenvolvedora sênior. Já viu de tudo, inclusive um app de pão em realidade aumentada.',
  },
  patricia: {
    id: 'patricia',
    name: 'Patrícia',
    role: 'RH',
    catchphrase: 'Vamos só ter uma conversinha rápida.',
    bio: 'Sorri o tempo todo. Ninguém sabe se isso é bom ou péssimo sinal.',
  },

  // Garçom — Cantina da Dona Lurdes
  lurdes: {
    id: 'lurdes',
    name: 'Dona Lurdes',
    role: 'Gerente e dona',
    catchphrase: 'Mesa parada é dinheiro parado!',
    bio: 'Abriu a cantina em 1994 com uma panela e um sonho. A panela ainda está lá. A paciência, nem tanto.',
  },
  arnaldo: {
    id: 'arnaldo',
    name: 'Seu Arnaldo',
    role: 'Cliente',
    catchphrase: 'Eu pedi bem passado. Bem. Passado.',
    bio: 'Cliente da mesa 7 há 12 anos. Sabe o cardápio de cor e reclama dele de cor também.',
  },
  tiao: {
    id: 'tiao',
    name: 'Tião',
    role: 'Cozinheiro',
    catchphrase: 'Sem comanda, não existe pedido.',
    bio: 'Comanda a cozinha com uma concha numa mão e um rádio de pilha na outra.',
  },

  // Operador de caixa — Supermercado Preço Bom
  wesley: {
    id: 'wesley',
    name: 'Wesley',
    role: 'Supervisor',
    catchphrase: 'Fila parada é cliente perdido.',
    bio: 'Supervisor mais jovem da rede. Usa fone com microfone até no almoço.',
  },
  neide: {
    id: 'neide',
    name: 'Dona Neide',
    role: 'Cliente',
    catchphrase: 'Eu só tenho essa notinha de cem, meu filho.',
    bio: 'Vai ao mercado todo dia às 18h, o horário mais cheio. Por princípio.',
  },
  bia: {
    id: 'bia',
    name: 'Bia',
    role: 'Caixa veterana',
    catchphrase: 'Código 4011 é banana. Decora que salva.',
    bio: 'Oito anos de caixa 3. Passa compra de olho fechado e conta troco de cabeça.',
  },
}
