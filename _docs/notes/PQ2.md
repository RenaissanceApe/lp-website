# PQ2: Previz maturity tool, branded and in five languages

## Changelog
#### Changed
- **The Previsualisation Maturity Assessment** (`/tools/previz-maturity/` and its PT, DE, FR and ES
  mirrors) now looks like the rest of the site. It has the same 700 px column, progress bar, option
  rows, back link (with its arrow) and Continue button as `quiz.html`. Type follows the DESIGN.md
  scale (body 16, small 14, labels in Space Mono caps, the level number at display-xl). Labels are in
  sentence case. On phones the actions stack and the button runs full width. The "press 1 to 4" hint
  is hidden on touch screens, and it now gives the real number of options (the sector question has 5).
- **Copy, EN and PT**, rewritten to `_docs/VOICE.md`: en-GB spelling (pre-visualisation, artefact),
  "pre-viz" as the glossary writes it, one dash per paragraph (lists in brackets instead of between
  dashes), numerals for "3 minutes", no repeated "no email", and PT without a gendered "o" for the
  reader. No question, option meaning or score changed.
- The question header reads "Question 5 of 13", like the quiz. The stage it measures is shown on the
  right.

#### Added
- **German, French and Spanish.** Every question, option, archetype, result line and button is
  translated (de-DE Sie, fr-FR vous, es-ES usted, `_docs/GLOSSARY.md` terms), and a second reader
  checked each language. The result card PNG is drawn in the page's language. The language switcher
  carries the answers across in all five.
- All five pages carry the same content block, with every string in all five languages, keyed by
  the same ids. The engine therefore sees the same data on every page, and only the page's `lang`
  picks the text.

All five pages stay `noindex`, unlinked and out of `sitemap.xml` until PQ3.

## Roadmap
| PQ2 | Built: the tool in the site's brand (DESIGN.md type, quiz.html components), copy to VOICE.md in EN and PT, translated into DE, FR and ES with a second reader each; one content block for all five languages; port test compares structure and scoring, not text. Still noindex until PQ3. |

## Pending: test lines (section 2)
- Open `/de/tools/previz-maturity/` (and `/fr/`, `/es/`) on a phone, finish the assessment, and read
  the result: every line should be in that language.
- Halfway through, switch from PT to ES with the language switcher: the answers and the question
  you were on should stay.
- On the result, download the card in DE and in FR: the card text should be in that language.

## Pending: new questions (section 3)
- **The tool's name in English.** PQ2 spells it "The Pre-visualisation Maturity Assessment" (VOICE
  V10 and §5: en-GB, "pre-visualisation"). The tool's own repository and PQ1 wrote "Previsualization".
  Keep the site spelling, or treat the name as a product name and keep "Previsualization"?
- **Archetype names: capitals and gender.** EN and PT title-case the 16 names ("The Beautiful
  Promise", "A Bela Promessa"). DE/FR/ES capitalise the first word after the article ("La Sala de
  máquinas"). Several PT names are masculine ("O Improvisador", "O Pragmático"). DE, FR and ES picked
  neutral nouns where they could ("Das Improvisationstalent", "La Improvisación"). One rule for all 16,
  or leave as is?
- **German "Kundschaft" for client.** It is neutral, as the glossary asks, but the DE reader says it
  sounds like shop customers. Should it be "Kunden"?
- **Trade words kept in English in the tool**, not yet in VOICE §5 / GLOSSARY §2: PT "moodboards",
  "renders", "patch", "rigging"; DE "Moodboards", "Equipment", "Patch", "Plots", "Layouts", "Pitch";
  ES "rigging", "patch", "visuales" (noun). For CR6 or the glossary owner to confirm.
- **Size, sector and goals questions** are kept (D-1205-W12 left nothing reading them; PQ2 keeps the
  port faithful). Drop them later to make the sheet 3 questions shorter?

## Glossary candidates (for GLOSSARY.md / VOICE.md §5)
| EN | PT | DE | FR | ES |
|---|---|---|---|---|
| self-assessment (eyebrow) | Autodiagnóstico | Selbsteinschätzung | Autodiagnostic | Autodiagnóstico |
| stage (of pre-viz) | fase | Phase | étape | fase |
| coverage · integration · intentionality | cobertura · integração · intencionalidade | Abdeckung · Integration · Absicht | couverture · intégration · intentionnalité | cobertura · integración · intencionalidad |
| moodboard | moodboard | Moodboard | planche d’ambiance | panel de inspiración |
| block diagram | diagrama de blocos | Blockdiagramm | schéma de principe | diagrama de bloques |
| high-fidelity visual | imagem de alta fidelidade | detailgetreue Visualisierung | visuel haute fidélité | visual de alta fidelidad |

## Strings changed, EN and PT side by side
"=" means that language did not change. The PT column is the final text, after the PT second reader.

### Content (`#pq-content`)
| Key | EN before | EN after | PT before | PT after |
|---|---|---|---|---|
| `meta.title` | The Previsualization Maturity Assessment | The Pre-visualisation Maturity Assessment | Diagnóstico de Maturidade em Pré-Visualização | Diagnóstico de maturidade em pré-visualização |
| `meta.intro` | Twelve questions, plus up to four follow-ups if you skip a stage. About three minutes. You get your result on screen — no email required. | Twelve questions, plus up to four follow-ups if you skip a stage. About 3 minutes. Your result shows on screen, with no email. | Doze perguntas, mais até quatro de seguimento se saltar alguma fase. Cerca de três minutos. O resultado aparece no ecrã — sem pedir email. | Doze perguntas, mais até quatro de seguimento se saltar alguma fase. Cerca de 3 minutos. O resultado aparece no ecrã, sem pedir email. |
| `personas.planner.name` | = | = | Organizador de Eventos | Organização de eventos |
| `personas.designer.name` | = | = | Designer AV / Estúdio Criativo | Designer AV / estúdio criativo |
| `personas.rental.name` | = | = | Empresa de Aluguer / Fornecedor Técnico | Empresa de aluguer / fornecedor técnico |
| `personas.freelancer.name` | = | = | Freelancer / Operador Individual | Profissional independente |
| `questions.0.options.3.label` | = | = | Trabalho sozinho, em várias destas áreas | Trabalho por conta própria, em várias destas áreas |
| `questions.2.options.0.label` | = | = | Corporativo e conferências | Eventos corporativos e conferências |
| `questions.2.options.4.label` | = | = | Uma mistura | Um pouco de tudo |
| `questions.3.prompt` | Before anything is designed in detail, do you produce rough concept material — sketches, moodboards, block diagrams — with the client or artist? | Before anything is designed in detail, do you produce rough concept material (sketches, moodboards, block diagrams) with the client or artist? | Antes de desenhar seja o que for em detalhe, produz material conceptual — esboços, moodboards, diagramas — com o cliente ou artista? | Antes de desenhar seja o que for em detalhe, produz material de conceito preliminar (esboços, moodboards, diagramas de blocos) com o cliente ou o artista? |
| `questions.4.prompt` | Do you produce high-fidelity visuals — renders, animations, pitch visuals — whose main job is to get a yes? | Do you produce high-fidelity visuals (renders, animations, pitch visuals) whose main job is to get a yes? | Produz imagens de alta fidelidade — renders, animações, visuais de apresentação — cuja função principal é conseguir um sim? | Produz imagens de alta fidelidade (renders, animações, imagens para a proposta) cuja função principal é conseguir um sim? |
| `questions.5.prompt` | Do you produce technical planning material — gear lists, patch, plots, layouts, power and rigging — before the final documentation? | Do you produce technical planning material (gear lists, patch, plots, layouts, power and rigging) before the final documentation? | Produz material de planeamento técnico — listas de equipamento, patch, plantas, layouts, energia e rigging — antes da documentação final? | Produz material de planeamento técnico (listas de equipamento, patch, plantas, implantações, energia e rigging) antes da documentação final? |
| `questions.6.prompt` | Do you produce a final package where accurate visuals and technical documentation are the same artifact, shared across every team? | Do you produce a final package where accurate visuals and technical documentation are the same artefact, shared across every team? | Produz um pacote final onde as imagens rigorosas e a documentação técnica são o mesmo artefacto, partilhado por todas as equipas? | Produz um pacote final em que as imagens rigorosas e a documentação técnica são o mesmo artefacto, partilhado por todas as equipas? |
| `questions.7.prompt` | When you skip the concept stage, that's usually because… | When you skip the concept stage, that’s usually because… | = | = |
| `questions.8.prompt` | When you skip high-fidelity visuals, that's usually because… | When you skip high-fidelity visuals, that’s usually because… | = | = |
| `questions.9.prompt` | When you skip technical planning, that's usually because… | When you skip technical planning, that’s usually because… | = | = |
| `questions.10.prompt` | When you skip the final integrated package, that's usually because… | When you skip the final integrated package, that’s usually because… | = | = |
| `questions.12.prompt` | = | = | Quando são envolvidas as pessoas técnicas pela primeira vez? | Quando é que os técnicos entram no projeto pela primeira vez? |
| `questions.12.options.1.label` | = | = | Depois do design ser aprovado | Depois de o design ser aprovado |
| `questions.13.prompt` | Is there a defined process — templates, naming, file structure — used across projects? | Is there a defined process (templates, naming, file structure) used across projects? | Existe um processo definido — templates, nomenclatura, estrutura de ficheiros — usado em todos os projetos? | Existe um processo definido (modelos, nomenclatura, estrutura de ficheiros) usado em todos os projetos? |
| `questions.13.options.3.label` | = | = | Documentado e cumprido | Documentado e é a norma |
| `questions.14.prompt` | How often do late technical surprises appear that previz could have caught? | How often do late technical surprises appear that pre-viz could have caught? | Com que frequência surgem surpresas técnicas tardias que a pré-visualização teria apanhado? | Com que frequência surgem surpresas técnicas tardias que a pré-viz podia ter detetado? |
| `questions.15.prompt` | = | = | O que gostaria mais de melhorar? | O que mais gostaria de melhorar? |
| `questions.15.options.2.label` | = | = | Passagem entre criativo e técnico | Passagem entre a parte criativa e a técnica |
| `optionSets.reason.0.label` | It's a deliberate call, project by project | It’s a deliberate call, project by project | = | = |
| `optionSets.reason.1.label` | Budget or time — and we know what it costs us | Budget or time, and we know what it costs us | Orçamento ou tempo — e sabemos o que isso nos custa | Orçamento ou tempo, e sabemos o que isso nos custa |
| `optionSets.reason.2.label` | It just doesn't come up | It doesn’t come up | Simplesmente não surge | Não chega a surgir |
| `optionSets.reason.3.label` | I hadn't thought of it as a stage | I hadn’t thought of it as a stage | Não pensava nisso como uma fase | Não tinha pensado nisso como uma fase |
| `archetypes.0000.line` | = | = | Tudo é decidido na sala, no próprio dia. | Decide-se tudo na sala, no próprio dia. |
| `archetypes.0010.name` | = | = | A Checklist | A Lista de Verificação |
| `archetypes.0010.line` | = | = | Planeia ao detalhe um conceito que ninguém acordou. | Planeia ao pormenor um conceito com que ninguém concordou. |
| `archetypes.0110.line` | = | = | Vende e planeia, não é dono de nenhuma ponta. | Vende e planeia, sem controlar nenhuma das pontas. |
| `archetypes.0101.name` | = | = | O Showroom | A Montra |
| `archetypes.0011.line` | = | = | Executa tudo, molda nada. | Executa tudo, não dá forma a nada. |
| `archetypes.1101.line` | = | = | Salta o planeamento técnico e paga tarde. | Salta o planeamento técnico e paga por isso mais tarde. |
| `archetypes.1111.line` | Every stage practised — the question is how well. | Every stage practised: the question is how well. | Todas as fases praticadas — a questão é com que qualidade. | Todas as fases praticadas: a questão é com que qualidade. |
| `axes.fidelity` | fidelity | Fidelity | fidelidade | Fidelidade |
| `axes.technical` | technical depth | Technical depth | profundidade técnica | Profundidade técnica |
| `axes.low` | low | Low | baixa | Baixa |
| `axes.high` | high | High | alta | Alta |
| `result.gap.coverage` | Coverage. Some stages are not part of how you work yet, which is where the largest single gain is available to you. | Coverage. Some stages are not part of how you work yet. That is where your largest single gain is. | Cobertura. Há fases que ainda não fazem parte da sua forma de trabalhar, e é aí que está o maior ganho disponível. | Cobertura. Há fases que ainda não fazem parte da sua forma de trabalhar. É aí que está o seu maior ganho. |
| `result.nextMove.Q1` | Start the next project with rough material — a sketch, a moodboard, a block diagram — before anything is designed in detail. It is the cheapest place to change your mind. | Start the next project with rough material (a sketch, a moodboard, a block diagram) before anything is designed in detail. It is the cheapest place to change your mind. | Comece o próximo projeto com material tosco — um esboço, um moodboard, um diagrama — antes de desenhar seja o que for em detalhe. É o sítio mais barato para mudar de ideias. | Comece o próximo projeto com material preliminar (um esboço, um moodboard, um diagrama de blocos) antes de desenhar seja o que for em detalhe. É a altura mais barata para mudar de ideias. |
| `result.nextMove.Q2` | = | = | Ponha uma imagem de alta fidelidade à frente da decisão antes de o orçamento fechar. É o que transforma uma ideia num sim. | Mostre uma imagem de alta fidelidade a quem decide antes de o orçamento fechar. É o que transforma uma ideia num sim. |
| `result.nextMove.Q3` | Write the technical layer down — gear, patch, plots, power — while the design is still moving. It is what stops the late surprises. | Write the technical layer down (gear, patch, plots, power) while the design is still moving. It is what stops the late surprises. | Escreva a camada técnica — equipamento, patch, plantas, energia — enquanto o desenho ainda se mexe. É o que trava as surpresas tardias. | Ponha por escrito a parte técnica (equipamento, patch, plantas, energia) enquanto o design ainda está a mudar. É o que evita as surpresas tardias. |
| `result.nextMove.Q4` | Make the accurate visuals and the technical documentation one artifact, shared by every team. It is what keeps the crew and the client looking at the same thing. | Make the accurate visuals and the technical documentation one artefact, shared by every team. It is what keeps the crew and the client looking at the same thing. | Faça das imagens rigorosas e da documentação técnica um só artefacto, partilhado por todas as equipas. É o que mantém a equipa e o cliente a olhar para a mesma coisa. | Faça das imagens rigorosas e da documentação técnica um só artefacto, partilhado por todas as equipas. É o que mantém a equipa técnica e o cliente a olhar para a mesma coisa. |
| `result.principle.emerging` | Skipping a stage is legitimate when you know you are doing it. The stages you set aside on purpose cost you nothing here — the ones you have never weighed are what hold the level down. | Skipping a stage is legitimate when you know you are doing it. The stages you set aside on purpose cost you nothing here. The ones you have never weighed are what hold the level down. | Saltar uma fase é legítimo quando se sabe que se está a saltar. As fases que põe de lado de propósito não lhe custam nada aqui — as que nunca pesou são as que seguram o nível. | Saltar uma fase é legítimo quando se sabe que se está a saltar. As fases que põe de lado de propósito não lhe custam nada aqui. As que nunca ponderou são as que puxam o nível para baixo. |
| `result.principle.integrated` | = | = | Não salta nada por acidente. Todas as fases que põe de lado, põe de propósito, e isso é uma posição e não uma falha. | Não salta nada por acaso. As fases que põe de lado, põe-nas de lado de propósito, e isso é uma posição, não uma lacuna. |

### Screens (the UI table in the page script)
| Key | EN before | EN after | PT before | PT after |
|---|---|---|---|---|
| `resume` | = | = | Continuar onde ficou | Retomar onde ficou |
| `keyboardHint` | Press 1 to 4, or use the arrow keys. | Press 1 to {n}, or use the arrow keys. | Prima 1 a 4, ou use as setas. | Prima uma tecla de 1 a {n} ou use as setas. |
| `multiHint` | = | = | Escolha as que se aplicarem. | Escolha todas as que se aplicam. |
| `routing` | profile | Profile | perfil | Perfil |
| `context` | context | Context | contexto | Contexto |
| `coverage` | coverage | Coverage | cobertura | Cobertura |
| `intentionality` | intentionality | Intentionality | intencionalidade | Intencionalidade |
| `integration` | integration | Integration | integração | Integração |
| `of` | of | (removed) | de | (removed) |
| `level` | level | Level | nível | Nível |
| `noPosition` | No position to plot yet — none of the four stages is in regular use. | No position to plot yet: none of the four stages is in regular use. | Ainda não há posição para marcar — nenhuma das quatro fases está em uso regular. | Ainda não há posição para marcar: nenhuma das quatro fases está em uso regular. |
| `holdingBack` | = | = | O que o está a segurar | O que está a travar a sua evolução |
| `downloadingCard` | Drawing… | Drawing the card… | A desenhar… | A desenhar o cartão… |
| `startOver` | Take it again | (removed) | Fazer de novo | (removed) |
| `cardFailed` | = | = | Não foi possível desenhar o cartão. O seu resultado não é afetado. | Não foi possível desenhar o cartão. O seu resultado não foi afetado. |
| `shareNote` | The address of this page now holds your answers: copy it to come back to this result or to share it. | This page’s address now holds your answers. Copy it to come back to this result or to share it. | O endereço desta página guarda agora as suas respostas: copie-o para voltar a este resultado ou para o partilhar. | O endereço desta página guarda agora as suas respostas. Copie-o para voltar a este resultado ou para o partilhar. |
| `question` | (none) | Question {i} of {n} | (none) | Pergunta {i} de {n} |

### Intro and head (static HTML)
| Where | EN before | EN after | PT before | PT after |
|---|---|---|---|---|
| `<title>` | Previsualization Maturity Assessment — Lumen and Pixel | Pre-visualisation Maturity Assessment — Lumen and Pixel | Diagnóstico de Maturidade em Pré-Visualização — Lumen and Pixel | Diagnóstico de maturidade em pré-visualização — Lumen and Pixel |
| meta description, og, twitter | Twelve questions, about three minutes: see where your team sits on the four stages of event previsualization. Your result shows on screen, with no email. | Twelve questions, about 3 minutes: see where your team sits on the four stages of event pre-visualisation. Your result shows on screen, with no email. | Doze perguntas, cerca de três minutos: … | Doze perguntas, cerca de 3 minutos: … |
| `.pq-note` | Your result appears on screen as soon as you finish. Nothing you answer leaves your browser: no email, no form, no tracking. | Nothing you answer leaves your browser: no form, no tracking. | O resultado aparece no ecrã assim que terminar. Nada do que responde sai do seu navegador: sem email, sem formulário, sem rastreio. | Nada do que responde sai do seu navegador: sem formulário, sem rastreio. |

The note lost "Your result appears on screen" and "no email" because the lead line just above
already says both (VOICE V6). The page still makes both claims.

## Second readers: what each changed
The tables show the first draft and the reader's version. I accepted every reader's change except
where noted.

### PT (European Portuguese)
| Key | First draft | After the second reader |
|---|---|---|
| `T.meta.title` | Diagnóstico de Maturidade em Pré-visualização | Diagnóstico de maturidade em pré-visualização |
| `PAGE.title` | Diagnóstico de Maturidade em Pré-visualização — Lumen and Pixel | Diagnóstico de maturidade em pré-visualização — Lumen and Pixel |
| `T.personas.planner.name` | Organizador de Eventos | Organização de eventos |
| `T.personas.designer.name` | Designer AV / Estúdio Criativo | Designer AV / estúdio criativo |
| `T.personas.rental.name` | Empresa de Aluguer / Fornecedor Técnico | Empresa de aluguer / fornecedor técnico |
| `T.personas.freelancer.name` | Profissional Independente | Profissional independente |
| `T.questions.2.options.0.label` | Corporativo e conferências | Eventos corporativos e conferências |
| `T.questions.2.options.4.label` | Uma mistura | Um pouco de tudo |
| `T.questions.3.prompt` | Antes de desenhar seja o que for em detalhe, produz material conceptual (esboços, moodboards, diagramas de blocos) com o cliente ou artista? | Antes de desenhar seja o que for em detalhe, produz material de conceito preliminar (esboços, moodboards, diagramas de blocos) com o cliente ou o artista? |
| `T.questions.4.prompt` | Produz imagens de alta fidelidade (renders, animações, visuais de apresentação) cuja função principal é conseguir um sim? | Produz imagens de alta fidelidade (renders, animações, imagens para a proposta) cuja função principal é conseguir um sim? |
| `T.questions.12.prompt` | Quando são envolvidas as pessoas técnicas pela primeira vez? | Quando é que os técnicos entram no projeto pela primeira vez? |
| `T.questions.13.options.3.label` | Documentado e cumprido | Documentado e é a norma |
| `T.questions.14.prompt` | Com que frequência surgem surpresas técnicas tardias que a pré-viz teria apanhado? | Com que frequência surgem surpresas técnicas tardias que a pré-viz podia ter detetado? |
| `T.questions.15.options.2.label` | Passagem entre criativo e técnico | Passagem entre a parte criativa e a técnica |
| `T.optionSets.reason.3.label` | Não pensava nisso como uma fase | Não tinha pensado nisso como uma fase |
| `T.archetypes.0000.line` | Tudo é decidido na sala, no próprio dia. | Decide-se tudo na sala, no próprio dia. |
| `T.archetypes.0010.line` | Planeia ao detalhe um conceito que ninguém acordou. | Planeia ao pormenor um conceito com que ninguém concordou. |
| `T.archetypes.0011.line` | Executa tudo, não molda nada. | Executa tudo, não dá forma a nada. |
| `T.archetypes.1101.line` | Salta o planeamento técnico e paga-o tarde. | Salta o planeamento técnico e paga por isso mais tarde. |
| `T.result.nextMove.Q1` | Comece o próximo projeto com material tosco (um esboço, um moodboard, um diagrama de blocos) antes de desenhar seja o que for em detalhe. É o sítio mais barato para mudar de ideias. | Comece o próximo projeto com material preliminar (um esboço, um moodboard, um diagrama de blocos) antes de desenhar seja o que for em detalhe. É a altura mais barata para mudar de ideias. |
| `T.result.nextMove.Q2` | Ponha uma imagem de alta fidelidade à frente da decisão antes de o orçamento fechar. É o que transforma uma ideia num sim. | Mostre uma imagem de alta fidelidade a quem decide antes de o orçamento fechar. É o que transforma uma ideia num sim. |
| `T.result.nextMove.Q3` | Escreva a camada técnica (equipamento, patch, plantas, energia) enquanto o desenho ainda se mexe. É o que trava as surpresas tardias. | Ponha por escrito a parte técnica (equipamento, patch, plantas, energia) enquanto o design ainda está a mudar. É o que evita as surpresas tardias. |
| `T.result.principle.emerging` | Saltar uma fase é legítimo quando se sabe que se está a saltar. As fases que põe de lado de propósito não lhe custam nada aqui. As que nunca pesou são as que seguram o nível. | Saltar uma fase é legítimo quando se sabe que se está a saltar. As fases que põe de lado de propósito não lhe custam nada aqui. As que nunca ponderou são as que puxam o nível para baixo. |
| `T.result.principle.integrated` | Não salta nada por acidente. Todas as fases que põe de lado, põe de propósito, e isso é uma posição e não uma falha. | Não salta nada por acaso. As fases que põe de lado, põe-nas de lado de propósito, e isso é uma posição, não uma lacuna. |
| `UI.resume` | Continuar onde ficou | Retomar onde ficou |
| `UI.keyboardHint` | Prima 1 a {n}, ou use as setas. | Prima uma tecla de 1 a {n} ou use as setas. |
| `UI.multiHint` | Escolha as que se aplicam. | Escolha todas as que se aplicam. |
| `UI.holdingBack` | O que está a travar o resultado | O que está a travar a sua evolução |
| `UI.cardFailed` | Não foi possível desenhar o cartão. O seu resultado não é afetado. | Não foi possível desenhar o cartão. O seu resultado não foi afetado. |

### DE
| Key | First draft | After the second reader |
|---|---|---|
| `T.scoring.bands.1.name` | Im Aufbau | Im Entstehen |
| `T.result.principle.structured` | Eine Phase auszulassen ist legitim, wenn es eine Entscheidung ist. Sie sind nah am vollen Bogen. Was fehlt, ist Beständigkeit, nicht mehr Phasen. | Eine Phase auszulassen ist legitim, wenn es eine Entscheidung ist. Sie sind nah am vollen Bogen. Was fehlt, ist Beständigkeit, nicht weitere Phasen. |
| `T.quadrants.Q2.name` | Überzeugung | Überzeugungsarbeit |
| `UI.intentionality` | Intentionalität | Absicht |
| `T.result.gap.intentionality` | Intentionalität. Einige Phasen fallen weg, ohne dass eine Entscheidung dahintersteht. Zu benennen, was Sie auslassen und warum, kostet nichts und bewirkt am meisten. | Absicht. Einige Phasen fallen weg, ohne dass eine Entscheidung dahintersteht. Zu benennen, was Sie auslassen und warum, kostet nichts und bewirkt am meisten. |
| `T.questions.10.prompt` | Wenn Sie das integrierte Abschlusspaket auslassen, hat das meist diesen Grund: | Wenn Sie das finale integrierte Paket auslassen, hat das meist diesen Grund: |
| `T.questions.11.options.3.label` | Eine einzige Datenquelle zieht sich durch alles | Eine einzige verbindliche Grundlage zieht sich durch alles |
| `T.optionSets.reason.2.label` | Das Thema kommt gar nicht auf | Das Thema kommt nicht auf |
| `T.questions.1.prompt` | Wie viele Personen arbeiten bei einem typischen Projekt mit Ihnen? | Wie viele Personen arbeiten mit Ihnen an einem typischen Projekt? |
| `T.questions.2.prompt` | Welche Art von Projekten machen Sie hauptsächlich? | Welche Art von Projekten realisieren Sie überwiegend? |
| `T.questions.13.prompt` | Gibt es einen festgelegten Prozess (Vorlagen, Benennung, Ordnerstruktur), der projektübergreifend gilt? | Gibt es einen festgelegten Prozess (Vorlagen, Namenskonventionen, Ordnerstruktur), der projektübergreifend gilt? |
| `T.questions.13.options.1.label` | Informell, und er hängt von der Person ab | Informell, je nach Person unterschiedlich |
| `T.questions.13.options.3.label` | Dokumentiert und Standard | Dokumentiert und als Standard etabliert |
| `T.questions.15.options.2.label` | Übergabe zwischen Kreativ und Technik | Übergabe zwischen Kreation und Technik |
| `T.personas.freelancer.name` | Freelance / Einzelunternehmen | Freiberuflich / Einzelunternehmen |
| `T.archetypes.1000.name` | Die Serviette | Die Serviettenskizze |
| `T.archetypes.1010.name` | Die Pragmatik | Der Pragmatismus |
| `T.archetypes.0000.line` | Alles wird vor Ort entschieden, am Tag selbst. | Alles wird am Showtag vor Ort entschieden. |
| `T.archetypes.1000.line` | Gute Ideen, kein Weg von der Idee zur Bühne. | Gute Ideen, aber kein Weg zur Bühne. |
| `T.archetypes.1110.line` | Drei Phasen stimmen, die Übergabe kippt. | Drei Phasen stimmen, an der Übergabe scheitert es. |
| `T.result.nextMove.Q2` | Legen Sie der Entscheidung eine detailgetreue Visualisierung zugrunde, bevor das Budget feststeht. Sie macht aus einer Idee ein Ja. | Zeigen Sie den Entscheidenden eine detailgetreue Visualisierung, bevor das Budget feststeht. Sie macht aus einer Idee ein Ja. |
| `T.result.nextMove.Q3` | Halten Sie die technische Ebene schriftlich fest (Equipment, Patch, Plots, Strom), solange sich das Design noch bewegt. Das verhindert späte Überraschungen. | Halten Sie die technische Ebene schriftlich fest (Equipment, Patch, Plots, Strom), solange das Design noch im Fluss ist. Das verhindert späte Überraschungen. |
| `T.result.principle.reactive` | Das ist eine Landkarte, kein Urteil. Fast der ganze Bogen ist noch offen, und genau dort liegt der Gewinn: Es reicht, eine Phase zu benennen, die Sie bisher auslassen. | Das ist eine Landkarte, kein Urteil. Fast der ganze Bogen ist noch offen, und genau dort liegt der Gewinn: Um weiterzukommen, reicht es, eine Phase zu benennen, die Sie bisher auslassen. |
| `PAGE.description` | Zwölf Fragen, etwa 3 Minuten: Sehen Sie, wo Ihr Team in den vier Phasen der Event-Previsualisierung steht. Ihr Ergebnis erscheint auf dem Bildschirm, ohne E-Mail. | Zwölf Fragen, etwa 3 Minuten: Sehen Sie, wo Ihr Team in den vier Phasen der Event-Previsualisierung steht. Ihr Ergebnis erscheint auf dem Bildschirm, ohne Angabe einer E-Mail-Adresse. |
| `T.meta.intro` | Zwölf Fragen, dazu bis zu vier Nachfragen, wenn Sie eine Phase auslassen. Etwa 3 Minuten. Ihr Ergebnis erscheint auf dem Bildschirm, ohne E-Mail. | Zwölf Fragen, dazu bis zu vier Nachfragen, wenn Sie eine Phase auslassen. Etwa 3 Minuten. Ihr Ergebnis erscheint auf dem Bildschirm, ohne Angabe einer E-Mail-Adresse. |
| `UI.multiHint` | Wählen Sie alles Zutreffende. | Wählen Sie alle zutreffenden Antworten. |

Not taken: none. Left as is on the reader's advice: "Kundschaft" (see section 3).

### FR
| Key | First draft | After the second reader |
|---|---|---|
| `T.questions.14.prompt` | À quelle fréquence surgissent des surprises techniques tardives que la prévisu aurait pu repérer ? | À quelle fréquence surgissent des surprises techniques tardives que la prévisualisation aurait pu repérer ? |
| `UI.nextMove` | Votre prochaine étape | Votre prochaine action |
| `T.questions.6.prompt` | Produisez-vous un dossier final où les visuels exacts et la documentation technique ne forment qu’un seul document, partagé par toutes les équipes ? | Produisez-vous un dossier final où les visuels précis et la documentation technique ne forment qu’un seul document, partagé par toutes les équipes ? |
| `T.result.nextMove.Q4` | Faites des visuels exacts et de la documentation technique un seul document, partagé par toutes les équipes. C’est ce qui permet à l’équipe technique et au client de regarder la même chose. | Faites des visuels précis et de la documentation technique un seul document, partagé par toutes les équipes. C’est ce qui permet à l’équipe technique et au client de regarder la même chose. |
| `T.result.nextMove.Q2` | Présentez un visuel haute fidélité avant que la décision ne soit prise et que le budget ne soit arrêté. C’est ce qui transforme une idée en oui. | Soumettez un visuel haute fidélité aux décideurs avant que le budget ne soit arrêté. C’est ce qui transforme une idée en oui. |
| `T.questions.1.options.1.label` | 2–10 | 2 à 10 |
| `T.questions.1.options.2.label` | 11–50 | 11 à 50 |
| `T.questions.1.options.0.label` | Juste moi | Moi uniquement |
| `T.optionSets.frequency.3.label` | Sur chaque projet | Sur tous les projets |
| `T.optionSets.reason.1.label` | Le budget ou le temps, et nous savons ce que cela nous coûte | Le budget ou les délais, et nous savons ce que cela nous coûte |
| `T.optionSets.reason.3.label` | Je ne l’avais pas vu comme une étape | Je n’avais pas vu cela comme une étape |
| `T.questions.11.options.3.label` | Une source unique de référence traverse tout le projet | Une source unique de référence sert à toutes les étapes |
| `T.questions.15.options.3.label` | Moins de surprises avant le spectacle | Moins de surprises avant le jour J |
| `T.archetypes.1000.name` | La Serviette | Le Coin de table |
| `T.archetypes.1000.line` | De bonnes idées, aucun chemin de l’idée à la scène. | De grandes idées, sans chemin jusqu’à la scène. |
| `T.archetypes.0110.line` | Vend et planifie, sans maîtriser aucun des deux bouts. | Vend et planifie, sans maîtriser ni l’amont ni l’aval. |
| `T.archetypes.1110.line` | Trois étapes réussies, chute au passage de relais. | Trois étapes réussies, puis trébuche au passage de relais. |
| `T.archetypes.1011.line` | Fait le travail difficile, n’a jamais le mérite de l’idée. | Fait le gros du travail, sans jamais avoir le mérite de l’idée. |
| `T.result.gap.coverage` | Couverture. Certaines étapes ne font pas encore partie de votre façon de travailler. C’est là que se trouve votre plus grand gain. | Couverture. Certaines étapes ne font pas encore partie de votre façon de travailler. C’est là que vous avez le plus à gagner. |
| `T.result.gap.intentionality` | Intentionnalité. Certaines étapes sont laissées de côté sans décision derrière. Nommer ce que vous sautez, et pourquoi, ne coûte rien et c’est ce qui change le plus. | Intentionnalité. Certaines étapes sont laissées de côté sans décision derrière. Nommer ce que vous sautez, et pourquoi, ne coûte rien et a le plus d’effet. |
| `T.result.principle.reactive` | C’est une carte, pas un verdict. Presque tout l’arc reste ouvert, et c’est là qu’est le gain : nommer une étape que vous sautez suffit pour avancer. | C’est une carte, pas un verdict. Presque tout l’arc reste ouvert, et c’est là qu’il y a à gagner : nommer une étape que vous sautez suffit pour avancer. |
| `T.result.principle.emerging` | Sauter une étape est légitime quand on le fait en connaissance de cause. Les étapes que vous écartez volontairement ne vous coûtent rien ici. Ce sont celles que vous n’avez jamais pesées qui tirent le niveau vers le bas. | Sauter une étape est légitime quand on le fait en connaissance de cause. Les étapes que vous écartez volontairement ne vous coûtent rien ici. Ce sont celles que vous n’avez jamais examinées qui tirent le niveau vers le bas. |
| `T.result.principle.structured` | Sauter une étape est légitime quand c’est une décision. Vous êtes proche de l’arc complet, et ce qui manque, c’est la régularité plutôt que des étapes supplémentaires. | Sauter une étape est légitime quand c’est une décision. Il vous reste peu pour couvrir l’arc complet, et ce qui manque, c’est la régularité plutôt que des étapes supplémentaires. |
| `T.result.principle.integrated` | Vous ne sautez rien par accident. Chaque étape que vous écartez, vous l’écartez volontairement, et c’est une position, pas un manque. | Vous ne sautez rien par accident. Chaque étape que vous écartez, vous l’écartez volontairement, et c’est un parti pris, pas une lacune. |
| `UI.multiHint` | Choisissez toutes les réponses qui s’appliquent. | Plusieurs réponses possibles. |
| `UI.cardFailed` | La carte n’a pas pu être créée. Votre résultat n’est pas affecté. | La carte n’a pas pu être créée. Votre résultat reste inchangé. |
| `UI.downloadCard` | Télécharger la carte de résultat | Télécharger votre carte de résultat |
| `PAGE.note` | Aucune de vos réponses ne quitte votre navigateur : pas de formulaire, pas de suivi. | Aucune de vos réponses ne quitte votre navigateur : pas de formulaire, pas de traçage. |
| `PAGE.nojs` | Ce diagnostic fonctionne dans votre navigateur et nécessite JavaScript. Activez JavaScript pour le faire. | Ce diagnostic fonctionne dans votre navigateur et nécessite JavaScript. Activez JavaScript pour y répondre. |

### ES
| Key | First draft | After the second reader |
|---|---|---|
| `T.meta.intro` | Doce preguntas, más hasta cuatro de seguimiento si se salta alguna fase. Unos 3 minutos. Su resultado aparece en pantalla, sin correo electrónico. | Doce preguntas, y hasta cuatro más si se salta alguna fase. Unos 3 minutos. Su resultado aparece en pantalla, sin pedirle el correo electrónico. |
| `PAGE.description` | Doce preguntas, unos 3 minutos: vea en qué punto está su equipo en las cuatro fases de la previsualización de eventos. Su resultado aparece en pantalla, sin correo electrónico. | Doce preguntas, unos 3 minutos: vea en qué punto está su equipo en las cuatro fases de la previsualización de eventos. Su resultado aparece en pantalla, sin pedirle el correo electrónico. |
| `T.personas.designer.name` | Diseño AV / estudio creativo | Diseño audiovisual / estudio creativo |
| `T.questions.1.prompt` | ¿Cuántas personas trabajan con usted en un proyecto típico? | ¿Cuántas personas trabajan con usted en un proyecto habitual? |
| `T.questions.2.options.4.label` | Una mezcla | Un poco de todo |
| `T.questions.3.prompt` | Antes de diseñar nada en detalle, ¿produce material conceptual básico (bocetos, paneles de inspiración, diagramas de bloques) con el cliente o el artista? | Antes de diseñar nada en detalle, ¿elabora material conceptual preliminar (bocetos, paneles de inspiración, diagramas de bloques) con el cliente o el artista? |
| `T.questions.4.prompt` | ¿Produce visuales de alta fidelidad (renderizados, animaciones, visuales de presentación) cuya función principal es conseguir un sí? | ¿Elabora visuales de alta fidelidad (renderizados, animaciones, visuales de presentación) cuya función principal sea conseguir un sí? |
| `T.questions.5.prompt` | ¿Produce material de planificación técnica (listas de equipos, patch, planos, implantaciones, electricidad y rigging) antes de la documentación final? | ¿Elabora material de planificación técnica (listas de equipos, patch, planos, implantaciones, electricidad y rigging) antes de la documentación final? |
| `T.questions.6.prompt` | ¿Produce un paquete final en el que los visuales precisos y la documentación técnica son el mismo documento, compartido por todos los equipos? | ¿Elabora un paquete final en el que los visuales precisos y la documentación técnica sean el mismo documento, compartido por todos los equipos? |
| `T.questions.11.options.3.label` | Una única fuente de referencia lo recorre todo | Una única fuente de referencia para todo el proyecto |
| `T.questions.12.prompt` | ¿Cuándo se implica por primera vez al equipo técnico? | ¿Cuándo participa por primera vez el equipo técnico? |
| `T.questions.13.options.1.label` | Informal, y varía según la persona | Informal y varía según la persona |
| `T.questions.14.prompt` | ¿Con qué frecuencia aparecen sorpresas técnicas de última hora que la previs habría detectado? | ¿Con qué frecuencia aparecen sorpresas técnicas de última hora que la previs podría haber detectado? |
| `T.questions.15.prompt` | ¿Qué le gustaría mejorar más? | ¿Qué es lo que más le gustaría mejorar? |
| `T.archetypes.0100.name` | La Bella Promesa | La Bella promesa |
| `T.archetypes.0001.name` | La Pieza de escaparate | La Pieza de exposición |
| `T.archetypes.1000.line` | Buenas ideas, ningún camino de la idea al escenario. | Grandes ideas, sin camino de la idea al escenario. |
| `T.archetypes.1100.line` | Brillante al principio, entrega un problema. | Brillante en las primeras fases, entrega un problema. |
| `T.archetypes.1001.line` | Del concepto al paquete final, nada en medio. | Del concepto al paquete final, sin nada en medio. |
| `T.result.gap.integration` | Integración. Las fases que practica no se conectan entre sí, así que cada una empieza de nuevo en lugar de partir de la anterior. | Integración. Las fases que practica no pasan de una a otra, así que cada una empieza de cero en lugar de partir de la anterior. |
| `T.result.gap.intentionality` | Intencionalidad. Algunas fases se quedan fuera sin una decisión detrás. Nombrar lo que se salta, y por qué, no cuesta nada y es lo que más cambia. | Intencionalidad. Algunas fases se quedan fuera sin una decisión detrás. Decir qué fases se salta y por qué no cuesta nada, y es lo que más diferencia marca. |
| `T.result.principle.emerging` | Saltarse una fase es legítimo cuando se sabe que se está haciendo. Las fases que deja de lado a propósito no le cuestan nada aquí. Las que nunca ha valorado son las que frenan el nivel. | Saltarse una fase es legítimo cuando se sabe que se está haciendo. Las fases que deja de lado a propósito no le cuestan nada aquí. Las que nunca ha valorado son las que lastran su nivel. |
| `T.result.principle.integrated` | No se salta nada por accidente. Cada fase que deja de lado, la deja a propósito, y eso es una postura, no una carencia. | No se salta nada sin querer. Cada fase que deja de lado, la deja a propósito, y eso es una postura, no una carencia. |
| `UI.keyboardHint` | Pulse de 1 a {n} o use las flechas. | Pulse una tecla del 1 al {n} o use las flechas del teclado. |
| `UI.downloadingCard` | Creando la tarjeta… | Generando la tarjeta… |
| `UI.cardFailed` | No se ha podido crear la tarjeta. Su resultado no se ve afectado. | No se ha podido generar la tarjeta. Su resultado no se ve afectado. |

## Port test
`_tools/previz-port-test.mjs` no longer requires the page content to equal `content/assessment.json`.
It now checks:
1. The content block, the engine and the screens script are each identical in all five pages.
2. The structure and scoring match `assessment.json`, with every string swapped for a slot. That
   covers ids, types, constructs, option values and order, showIf, option sets, weights, caps,
   ceilings, bands and archetype keys.
3. Every string is filled in all five languages.
4. The tool's own 56 tests (scoring, content, hash) still pass against the port. The content tests
   still hold the EN and PT copy to the tool's own rules: no "!", the principle wording, and the
   question count in the intro.

I made sure the structure check fails when a score or an option value is changed.

## Session prompt
none (no PQ prompt in `_docs/SESSION_PROMPTS.md`)
