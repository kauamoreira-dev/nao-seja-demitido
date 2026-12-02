import type { CharacterId } from '../engine/types'

export interface Character {
  id: CharacterId
  name: string
  role: string
  catchphrase: string
  bio: string
}

export const COMPANY = {
  name: 'Sinergia Digital S.A.',
  motto: 'Transformando reuniões em reuniões desde 2009.',
  project: 'PãoJá',
  projectPitch: 'o app de delivery da Padaria do Marcelo',
}

export const CHARACTERS: Record<CharacterId, Character> = {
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
    role: 'Colega experiente',
    catchphrase: 'Antes de escrever código, escreve a pergunta.',
    bio: 'Desenvolvedora sênior. Já viu de tudo — inclusive um app de pão em realidade aumentada.',
  },
  patricia: {
    id: 'patricia',
    name: 'Patrícia',
    role: 'RH',
    catchphrase: 'Vamos só ter uma conversinha rápida.',
    bio: 'Sorri o tempo todo. Ninguém sabe se isso é bom ou péssimo sinal.',
  },
}
