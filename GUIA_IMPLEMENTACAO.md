# 🔥 EspettoBR - Cardápio Digital | Guia de Implementação

## 📋 Sobre o Projeto

Cardápio digital completo para **EspettoBR** com sistema de pedidos online, integração com WhatsApp, carrinho de compras e design responsivo.

### ✨ Funcionalidades Principais

- ✅ **Cardápio Completo** - 7 categorias com 40+ itens
- ✅ **Carrinho de Compras** - Adicione/remova itens em tempo real
- ✅ **Sistema de Pedidos** - Formulário com endereço e forma de pagamento
- ✅ **Integração WhatsApp** - Envio automático de pedidos
- ✅ **Múltiplas Formas de Pagamento** - PIX, Cartão, Alias, Bitcoin
- ✅ **Vídeo de Fundo** - Hero banner com vídeo de espetinhos na brasa
- ✅ **Design Responsivo** - Mobile, tablet e desktop
- ✅ **QR Code** - Para acesso rápido ao cardápio

---

## 🚀 Como Implementar

### Opção 1: Hospedagem Estática (Recomendado para Iniciantes)

A pasta `espettobr_static/` contém a versão HTML pura, pronta para hospedar em qualquer serviço.

#### Passo a Passo:

1. **Extraia o arquivo ZIP**
   ```bash
   unzip espettobr_codigo_completo.zip
   cd espettobr_cardapio/espettobr_static
   ```

2. **Hospede em Netlify (Gratuito)**
   - Acesse [netlify.com](https://netlify.com)
   - Clique em "Add new site" → "Deploy manually"
   - Arraste a pasta `espettobr_static` para a área de upload
   - Seu site estará online em segundos!

3. **Hospede em Vercel (Gratuito)**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Selecione a pasta `espettobr_static`
   - Deploy automático!

4. **Hospede em GitHub Pages (Gratuito)**
   - Crie um repositório no GitHub
   - Faça upload da pasta `espettobr_static`
   - Ative GitHub Pages nas configurações
   - Seu site estará em `seu-usuario.github.io/espettobr_static`

---

### Opção 2: Hospedagem com Servidor Node.js (Avançado)

Para usar todas as funcionalidades do projeto completo:

1. **Instale as dependências**
   ```bash
   cd espettobr_cardapio
   npm install
   # ou
   pnpm install
   ```

2. **Configure as variáveis de ambiente**
   ```bash
   cp .env.example .env
   # Edite o arquivo .env com suas configurações
   ```

3. **Execute em desenvolvimento**
   ```bash
   npm run dev
   # ou
   pnpm dev
   ```
   Acesse: `http://localhost:3000`

4. **Faça o build para produção**
   ```bash
   npm run build
   # ou
   pnpm build
   ```

5. **Execute em produção**
   ```bash
   npm run start
   # ou
   pnpm start
   ```

---

## 📁 Estrutura do Projeto

```
espettobr_cardapio/
├── espettobr_static/           # Versão HTML estática (pronta para hospedar)
│   ├── index.html              # Página principal
│   ├── logo.png                # Logo do EspettoBR
│   ├── hero-video.mp4          # Vídeo de fundo
│   └── README.md               # Instruções
│
├── client/                     # Frontend React
│   ├── src/
│   │   ├── pages/Home.tsx      # Página principal
│   │   ├── components/         # Componentes reutilizáveis
│   │   └── index.css           # Estilos globais
│   ├── public/                 # Arquivos estáticos
│   └── index.html              # Template HTML
│
├── server/                     # Backend Node.js
│   ├── index.ts                # Servidor principal
│   ├── db.ts                   # Configuração do banco de dados
│   └── routers.ts              # Rotas da API
│
├── package.json                # Dependências do projeto
├── vite.config.ts              # Configuração do Vite
└── tsconfig.json               # Configuração do TypeScript
```

---

## 🔧 Personalizações

### Alterar Número do WhatsApp

**No arquivo `espettobr_static/index.html`:**
```javascript
// Linha ~1029
const WHATSAPP_NUMBER = "5491176045122"; // Altere este número
```

**No arquivo `client/src/pages/Home.tsx`:**
```typescript
// Linha ~124
const whatsappNumber = "5491176045122"; // Altere este número
```

### Alterar Horários de Funcionamento

**No arquivo `espettobr_static/index.html`:**
Procure por "Seg-Qui: 18h00 - 23:30" e altere conforme necessário.

**No arquivo `client/src/pages/Home.tsx`:**
Procure pela seção de horários e atualize.

### Alterar Localização do Google Maps

**No arquivo `espettobr_static/index.html`:**
Procure por "google.com/maps" e altere a URL.

**No arquivo `client/src/pages/Home.tsx`:**
```typescript
// Linha ~125
const googleMapsUrl = "https://www.google.com/maps/..."; // Altere a URL
```

### Alterar Redes Sociais

**No arquivo `espettobr_static/index.html`:**
Procure por "facebook.com" e "instagram.com" e altere os links.

**No arquivo `client/src/pages/Home.tsx`:**
Procure pela seção de redes sociais e atualize os links.

---

## 📱 Informações de Contato

**WhatsApp:** +54 9 11 7604-5122  
**Localização:** Em frente ao Lago da República, lado da UCP à 50 metros, Ciudad del Este, Paraguai  
**Horários:**
- Seg-Qui: 18h00 - 23h30
- Sex-Sab: 17h30 - 00h00
- Dom: Fechado

---

## 🎨 Paleta de Cores

- **Primário:** #C1440E (Laranja queimado)
- **Secundário:** #D4A574 (Dourado)
- **Escuro:** #2C2416 (Marrom chocolate)
- **Claro:** #F4D4A8 (Bege claro)

---

## 💡 Dicas Importantes

1. **Teste em Mobile** - Acesse o site pelo celular para verificar responsividade
2. **Teste o WhatsApp** - Clique no botão de WhatsApp e verifique se abre corretamente
3. **Teste o Carrinho** - Adicione itens e verifique se o pedido é enviado corretamente
4. **Teste o Vídeo** - Verifique se o vídeo de fundo carrega e reproduz corretamente
5. **Teste o QR Code** - Escaneie o QR code e verifique se direciona para o site

---

## 🐛 Troubleshooting

### O vídeo não carrega
- Verifique se o arquivo `hero-video.mp4` está na pasta `espettobr_static/`
- Verifique se o navegador suporta HTML5 video
- Tente usar um navegador diferente

### O WhatsApp não abre
- Verifique se o número está correto (sem espaços ou caracteres especiais)
- Verifique se o dispositivo tem WhatsApp instalado
- Tente acessar manualmente: `https://wa.me/5491176045122`

### O site não carrega corretamente
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Tente em modo anônimo/privado
- Verifique a conexão com a internet

---

## 📞 Suporte

Para dúvidas ou problemas, entre em contato com o desenvolvedor.

---

**Desenvolvido com ❤️ para EspettoBR**  
**Versão:** 1.0.0  
**Data:** Novembro de 2025

