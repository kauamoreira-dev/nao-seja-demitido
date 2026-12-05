// Gera docs/ROTEIRO.md a partir do conteúdo real do jogo, para o documento nunca ficar desatualizado.
// Uso: npm run docs:roteiro
import { writeFileSync } from 'node:fs'
import { CHARACTERS } from '../src/content/characters'
import { ENDINGS, ENDING_ORDER } from '../src/content/endings'
import { PROFESSIONS } from '../src/content/professions'
import type { Condition, Effects } from '../src/engine/types'

const LABEL: Record<string, string> = { chefe: 'Chefe', cliente: 'Cliente', qualidade: 'Qualidade', energia: 'Energia' }
const fx = (e: Effects | undefined) =>
  Object.entries(e ?? {})
    .map(([k, v]) => `${LABEL[k]} ${v! > 0 ? '+' : ''}${v}`)
    .join(', ') || '—'
const cond = (c: Condition | undefined): string => {
  if (!c) return ''
  if ('flag' in c) return `\`${c.flag}\``
  if ('notFlag' in c) return `sem \`${c.notFlag}\``
  if ('all' in c) return c.all.map(cond).join(' E ')
  if ('any' in c) return c.any.map(cond).join(' OU ')
  if ('lt' in c) return `${LABEL[c.stat]} < ${c.lt}`
  return `${LABEL[c.stat]} ≥ ${c.gte}`
}
const PRACTICE: Record<string, string> = { boa: 'boa prática', atalho: 'atalho', risco: 'arriscado' }
const FORMAT: Record<string, string> = {
  presencial: 'Conversa presencial',
  chat: 'Mensagem',
  email: 'E-mail',
  reuniao: 'Reunião',
  notificacao: 'Notificação no celular',
  rh: 'Comunicado',
}

let md = `# Roteiro completo — NÃO SEJA DEMITIDO!

> Gerado automaticamente a partir de \`src/content\` por \`scripts/export-roteiro.ts\`. Para editar o jogo, edite os arquivos de conteúdo e rode \`npm run docs:roteiro\`.

Três profissões, 10 decisões cada, em dois turnos de 5 com um intervalo no meio. Efeitos listados são os valores **base**; variações por escolhas anteriores aparecem em "Memória". Regras em [REGRAS.md](REGRAS.md).

`
for (const pack of PROFESSIONS) {
  md += `\n## ${pack.name} — ${pack.company}\n\n${pack.briefing}\n\n`
  md += `**Elenco:** ${pack.cast.map((id) => `${CHARACTERS[id].name} (${CHARACTERS[id].role})`).join(', ')}. **Intervalo:** ${pack.breakName}.\n`
  for (let part = 1; part <= 2; part++) {
    md += `\n### Turno ${part}: ${pack.parts[part - 1].name}\n`
    for (const s of pack.scenes.filter((x) => x.part === part)) {
      md += `\n#### ${s.id}. ${s.title}\n\n`
      md += `- **Personagem:** ${CHARACTERS[s.speaker].name} · **Formato:** ${FORMAT[s.format]} · **Horário:** ${s.time}\n`
      md += `- **Conceito:** ${s.concept.name} — ${s.concept.explanation}\n\n`
      md += `**Contexto:** ${s.context}\n\n`
      md += s.lines.map((l) => `> ${l}`).join('\n>\n') + '\n\n'
      for (const v of s.variants ?? []) md += `*Variação se ${cond(v.when)}:* ${v.context ?? ''} ${v.lines ? v.lines.map((l) => `“${l}”`).join(' ') : ''}\n\n`
      md += `| | Alternativa | Efeitos | Leitura |\n|---|---|---|---|\n`
      for (const c of s.choices) md += `| ${c.id.toUpperCase()} | ${c.label} | ${fx(c.effects)}${c.overtime ? ' · invade o descanso' : ''} | ${PRACTICE[c.practice]} |\n`
      md += '\n'
      for (const c of s.choices) {
        md += `- **${c.id.toUpperCase()} → reação:** ${c.outcome}`
        if (c.setFlags?.length) md += ` *(marca ${c.setFlags.map((f) => `\`${f}\``).join(', ')})*`
        md += '\n'
        for (const v of c.variants ?? []) md += `  - Memória — se ${cond(v.when)}: ${fx(v.effects)}${v.outcome ? `. “${v.outcome}”` : ''}\n`
        for (const dl of c.delayed ?? []) md += `  - Consequência futura na decisão ${dl.atScene}${dl.when ? ` (se ${cond(dl.when)})` : ''}: ${fx(dl.effects)}. “${dl.text}”\n`
        md += `  - Dica: ${c.insight}\n`
      }
    }
  }
  md += `\n### Finais — ${pack.name}\n\n| Final | Mensagem |\n|---|---|\n`
  for (const id of ENDING_ORDER) md += `| **${ENDINGS[id].title}** | ${pack.endings[id].message} |\n`
}
md += `\n## Critérios dos finais\n\n| Final | Critério |\n|---|---|\n`
for (const id of ENDING_ORDER) md += `| **${ENDINGS[id].title}** | ${ENDINGS[id].criteria} |\n`
writeFileSync('docs/ROTEIRO.md', md)
console.log('docs/ROTEIRO.md gerado')
