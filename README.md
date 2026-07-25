# Boas Patas — landing page de demonstração

Landing page de portefólio para uma **clínica veterinária fictícia** em Alverca do
Ribatejo. Não é o site de um cliente real: serve para mostrar a potenciais clientes
o tipo e a qualidade de página que sei fazer.

## Como se percebe que é uma demonstração

A honestidade é a regra número um deste projeto. Quem chega por link direto vê:

- **Faixa fixa no topo** — "Demonstração — clínica fictícia criada por Miguel
  Lopes", com link para o meu site ([`src/components/faixa-demo.tsx`](src/components/faixa-demo.tsx)).
- **CTAs que não fingem** — nenhum botão liga, envia email ou submete o
  formulário. Todos abrem um aviso a explicar que é uma demonstração
  ([`src/components/demo/demo-provider.tsx`](src/components/demo/demo-provider.tsx)).
- **Testemunhos rotulados** — cada cartão tem o selo "Exemplo fictício" e a
  secção diz por extenso que são inventados.
- **Equipa rotulada** — nota a dizer que as fotografias são de stock e que as
  pessoas retratadas não têm ligação aos nomes inventados.
- **Contactos e morada visivelmente falsos** — `210 000 000`, `boaspatas.demo`,
  mapa ilustrativo com aviso.
- **`noindex, nofollow`** nas metatags e `Disallow: /` no `robots.txt`
  ([`src/app/robots.ts`](src/app/robots.ts)).
- **Imagem Open Graph** com uma faixa "DEMONSTRAÇÃO" impressa, para o aviso
  viajar com o link quando alguém o partilha
  ([`src/app/opengraph-image.tsx`](src/app/opengraph-image.tsx)).

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui (base Radix) ·
`next/image` com importações estáticas e placeholder blur · `next/font`
(Sora + Inter).

## Direção de arte

Índigo profundo, periwinkle e branco, com um âmbar quente a pontuar. A
profundidade é feita de lavagens de gradiente e sombras largas e difusas —
não há um único contorno duro na página.

Estrutura, que é o que a distingue de uma landing genérica:

- hero escuro de onde o cabeçalho translúcido emerge, sem barra de separação
- painel de números que cavalga a fronteira entre o hero e o branco
- serviços em bento, com células de pesos diferentes em vez de uma grelha de
  cartões iguais
- coluna de título fixa nos benefícios e nas perguntas, enquanto o conteúdo
  passa ao lado
- retratos da equipa em desnível vertical
- fotografias com o mesmo tratamento cromático frio, aplicado com `sharp`

## Correr localmente

```bash
npm install
```

```bash
npm run dev
```

## Antes de publicar

1. **Link do autor** — em [`src/lib/site.ts`](src/lib/site.ts), troque
   `AUTOR.url` de `"#"` pelo URL do seu site. Esse valor alimenta a faixa do
   topo, o rodapé e o botão do aviso de demonstração.
2. **URL do site** — defina `NEXT_PUBLIC_SITE_URL` (ver abaixo). É o que torna
   absolutos os URLs das metatags Open Graph. Sem ela, em Vercel usa-se
   automaticamente o domínio de produção do projeto.

## Deploy no Vercel, num subdomínio

### 1. Pôr o código no GitHub

```bash
git remote add origin https://github.com/<utilizador>/boas-patas-demo.git
```

```bash
git push -u origin master
```

### 2. Importar no Vercel

1. Em [vercel.com/new](https://vercel.com/new), escolha **Import Git Repository**
   e selecione o repositório.
2. O Vercel deteta Next.js sozinho — não é preciso mexer em *Build Command* nem
   em *Output Directory*.
3. Clique em **Deploy**. Ao fim de ~1 minuto tem um URL `*.vercel.app`.

### 3. Apontar o subdomínio

Assumindo que o seu domínio é `miguellopes.pt` e quer publicar em
`boaspatas.miguellopes.pt`:

1. No projeto, vá a **Settings → Domains** e escreva
   `boaspatas.miguellopes.pt`. Carregue em **Add**.
2. O Vercel mostra o registo DNS a criar. Vá ao painel de DNS do seu registrar e
   acrescente:

   | Tipo    | Nome (host) | Valor                   |
   | ------- | ----------- | ----------------------- |
   | `CNAME` | `boaspatas` | `cname.vercel-dns.com.` |

   Se o domínio já estiver com os nameservers do Vercel, o registo é criado
   automaticamente e pode saltar este passo.
3. A propagação demora normalmente poucos minutos. Quando o Vercel marcar o
   domínio como **Valid Configuration**, o certificado HTTPS é emitido sozinho.

### 4. Definir a variável de ambiente

Em **Settings → Environment Variables**, adicione para o ambiente *Production*:

| Nome                   | Valor                              |
| ---------------------- | ---------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `https://boaspatas.miguellopes.pt` |

Faça **Redeploy** a seguir, para as metatags Open Graph passarem a apontar para
o subdomínio definitivo.

### 5. Confirmar

- Abra `https://boaspatas.miguellopes.pt/robots.txt` — deve mostrar
  `Disallow: /`.
- Cole o link no WhatsApp ou no LinkedIn e veja a pré-visualização: deve
  aparecer o cartão com a faixa "DEMONSTRAÇÃO".

## Fotografias

Fotografias de stock do [Unsplash](https://unsplash.com), descarregadas para
`src/assets/` para não haver dependência de um CDN externo em produção.
