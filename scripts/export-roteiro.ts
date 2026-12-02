// Gera docs/ROTEIRO.md a partir do conteúdo real do jogo — o documento nunca fica desatualizado.
// Uso: npx tsx scripts/export-roteiro.ts
import { writeFileSync } from 'node:fs'
import { CHARACTERS } from '../src/content/characters'
import { ENDINGS, ENDING_ORDER } from '../src/content/endings'
import { DAY_NAMES, DAY_THEMES, SCENES } from '../src/content/scenes'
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
const PRACTICE = { boa: 'boa prática', atalho: 'atalho', risco: 'arriscado' }
const FORMAT = { presencial: 'Conversa presencial', chat: 'Mensagem instantânea', email: 'E-mail', reuniao: 'Reunião', notificacao: 'Notificação no celular', rh: 'Comunicado do RH' }

let md = `# Roteiro completo — NÃO SEJA DEMITIDO!

> Gerado automaticamente a partir de \`src/content\` por \`scripts/export-roteiro.ts\`. Para editar o jogo, edite os arquivos de conteúdo e rode o script de novo.

Efeitos listados são os valores **base**; variações por escolhas anteriores aparecem em "Memória".
Ganhos acima de 80 valem metade (exceto energia). Veja as regras em [REGRAS.md](REGRAS.md).

`
for (let d = 1; d <= 5; d++) {
  md += `\n## ${DAY_NAMES[d - 1]} — ${DAY_THEMES[d - 1].title}\n`
  for (const s of SCENES.filter((x) => x.day === d)) {
    md += `\n### ${s.id}. ${s.title}\n\n`
    md += `- **Personagem:** ${CHARACTERS[s.speaker].name} (${CHARACTERS[s.speaker].role}) · **Formato:** ${FORMAT[s.format]} · **Horário:** ${s.time}\n`
    md += `- **Conceito:** ${s.concept.name} — ${s.concept.explanation}\n\n`
    md += `**Contexto:** ${s.context}\n\n`
    md += s.lines.map((l) => `> ${l}`).join('\n>\n') + '\n\n'
    for (const v of s.variants ?? []) {
      md += `*Variação se ${cond(v.when)}:* ${v.context ?? ''} ${v.lines ? v.lines.map((l) => `“${l}”`).join(' ') : ''}\n\n`
    }
    md += `| | Alternativa | Efeitos | Leitura |\n|---|---|---|---|\n`
    for (const c of s.choices) md += `| ${c.id.toUpperCase()} | ${c.label} | ${fx(c.effects)}${c.overtime ? ' · hora extra' : ''} | ${PRACTICE[c.practice]} |\n`
    md += '\n'
    for (const c of s.choices) {
      md += `- **${c.id.toUpperCase()} → consequência:** ${c.outcome}`
      if (c.setFlags?.length) md += ` *(marca ${c.setFlags.map((f) => `\`${f}\``).join(', ')})*`
      md += '\n'
      for (const v of c.variants ?? []) md += `  - Memória — se ${cond(v.when)}: ${fx(v.effects)}${v.outcome ? `. “${v.outcome}”` : ''}\n`
      for (const dl of c.delayed ?? [])
        md += `  - Consequência futura na situação ${dl.atScene}${dl.when ? ` (se ${cond(dl.when)})` : ''}: ${fx(dl.effects)}. “${dl.text}”\n`
      md += `  - Post-it da Júlia: ${c.insight}\n`
    }
  }
}
md += `\n## Finais\n\n| Final | Critério | Mensagem |\n|---|---|---|\n`
for (const id of ENDING_ORDER) md += `| **${ENDINGS[id].title}** | ${ENDINGS[id].criteria} | ${ENDINGS[id].message} |\n`
writeFileSync('docs/ROTEIRO.md', md)
console.log('docs/ROTEIRO.md gerado')
