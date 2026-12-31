<<<<<<< HEAD
# Victor & Sabrina — Site de Casamento 💍

Site de convite de casamento **mobile first**, em português, com paleta **creme, verde-oliva, rosa antigo e marrom**, inspirado na imagem de referência (lírios brancos e astromélias com detalhes marrons nos cantos).

**Casamento:** 04 de abril de 2027, às 19h — Av. dos Imigrantes, 610, Varginha, MG, Brasil

## Estrutura de arquivos

```
casamento-victor-e-sabrina/
├── index.html              ← página principal (todas as seções comentadas)
├── presentes.html          ← página da lista de presentes (provisória)
├── css/
│   ├── style.css           ← estilos principais (mobile first), comentado
│   └── media-query.css     ← adaptações para tablet (≥768px) e PC (≥1024px)
├── js/
│   └── script.js           ← contagem regressiva, carrossel, menu e animações
└── imagens/
    ├── casal-principal.jpg ← foto principal do casal (Nossa História)
    ├── casal-maos.jpg      ← carrossel: mãos entrelaçadas
    ├── paisagem-por-do-sol.jpg ← carrossel: paisagem mineira ao entardecer
    ├── buque-lirios.jpg    ← carrossel: buquê de lírios e astromélias
    ├── casal-jardim.jpg    ← carrossel: casal no jardim
    ├── salao-aquarela.jpg  ← aquarela do salão de eventos (Data e Local)
    ├── floral-canto.png    ← arranjo floral transparente (cantos das seções)
    └── floral-escuro.jpg   ← fundo floral escuro (Mensagem Especial)
```

## Seções da página

1. **Capa (hero)** — flores nos cantos, nomes e data
2. **Nossa História** — texto da referência + foto principal + **carrossel de fotos** logo abaixo (setas, bolinhas, deslize e troca automática)
3. **Data e Local** — aquarela do salão, data/horário/endereço e botão “Ver no mapa” (Google Maps)
4. **Contagem regressiva** — dias, horas, minutos e segundos até 04/04/2027 19h (atualiza a cada segundo)
5. **Mensagem Especial** — fundo escuro floral + botão para a lista de presentes (`presentes.html`, ainda provisória)
6. **Confirme sua presença (RSVP)** — botão que abre o WhatsApp **+55 15 98184-8674** com a mensagem de confirmação pronta

Menu superior aparece **apenas no início** (some ao rolar). Animações suaves de aparecimento e balanço discreto das flores. Todos os arquivos têm **comentários em português** explicando cada parte — inclusive as imagens.

## Como personalizar

- **Trocar as fotos:** substitua os arquivos em `imagens/` mantendo os mesmos nomes.
- **Trocar textos/datas:** edite `index.html` (busque por “Victor”, “04 de abril”, etc.). A contagem regressiva usa a data em `js/script.js` (`new Date(2027, 3, 4, 19, 0, 0)`).
- **Cores:** todas ficam nas variáveis `:root` no topo de `css/style.css`.
- **Lista de presentes:** quando estiver pronta, edite `presentes.html` (há um comentário “TODO” indicando onde colocar o link da loja/Pix).
- **WhatsApp:** o número está nos links `wa.me/5515981848674` em `index.html`.

## Como publicar (prévia)

Basta servir esta pasta como site estático, por exemplo:

```bash
cd casamento-victor-e-sabrina
python3 -m http.server 8000
# abra http://localhost:8000
```

Ou arraste a pasta para qualquer hospedagem de sites estáticos (Netlify, Vercel, GitHub Pages, etc.) — não é necessário banco de dados nem servidor.
=======
# source

Site base criado com Vibe code do manus... 
.
Refinado, debug, e atualizado manualmente
>>>>>>> 8c556ccbc4c7cc3d85e9d60546d0043ea043d941
