# 🌿 Chácara Madrugada Camponesa — Site Oficial

> Site premium para locação de chácara em Piratininga-SP.  
> Stack: HTML/CSS/JS Vanilla + Decap CMS + Netlify + GitHub

---

## 📁 Estrutura de Pastas

```
/
├── index.html                   → Página principal do site
├── sitemap.xml                  → Mapa do site (SEO)
├── robots.txt                   → Instruções para buscadores
├── manifest.json                → Configuração PWA
├── netlify.toml                 → Configurações de deploy e headers
│
├── dados/                       → Arquivos JSON editáveis pelo CMS
│   ├── hero.json                → Seção capa (título, subtítulo, imagem de fundo)
│   ├── historia.json            → Seção história da chácara
│   ├── diferenciais.json        → Cards de diferenciais
│   ├── estruturas.json          → Accordion de espaços e serviços
│   ├── galeria.json             → Galeria de fotos e vídeos
│   ├── depoimentos.json         → Carrossel de depoimentos
│   ├── contato.json             → Contato, endereço e mapa
│   └── regras.json              → Regras de convivência
│
├── assets/
│   ├── css/style.css            → Folha de estilos completa
│   ├── js/main.js               → JavaScript principal
│   └── images/
│       ├── logo.svg             → ⚠️ ADICIONAR: Logo da chácara
│       ├── favicon.ico          → ⚠️ ADICIONAR: Favicon
│       ├── icon-192.png         → ⚠️ ADICIONAR: Ícone PWA 192×192
│       ├── icon-512.png         → ⚠️ ADICIONAR: Ícone PWA 512×512
│       └── uploads/             → Imagens enviadas pelo CMS (auto-gerenciada)
│
└── admin/
    ├── index.html               → Painel Decap CMS
    ├── config.yml               → Configuração das coleções do CMS
    └── preview.css              → CSS do Live Preview no painel
```

---

## 🖼️ Guia de Imagens

### Nomenclatura e tamanhos recomendados

| Imagem | Nome sugerido | Tamanho ideal |
|---|---|---|
| Fundo do hero | `hero-bg.jpg` | 1920×1080px |
| Foto da história | `historia-familia.jpg` | 1200×900px |
| Fotos da galeria | `galeria-piscina.jpg`, `galeria-area-verde.jpg`, etc. | 1200×800px |
| Foto do depoimento | `dep-nome.jpg` | 200×200px |
| Logo | `logo.svg` ou `logo.png` | 240×80px (fundo transparente) |
| Favicon | `favicon.ico` | 32×32px |

### Dicas de qualidade
- Use **JPG** para fotos e **PNG/SVG** para logos e ícones
- Comprima as imagens antes do upload em: https://squoosh.app
- O CMS aceita imagens de até ~5MB por arquivo
- Prefira **WebP** para máxima performance (suportado em todos navegadores modernos)

---

## 🚀 Passo a Passo para Publicar

### 1. Criar o repositório no GitHub

1. Acesse https://github.com e faça login
2. Clique em **"New repository"**
3. Nome: `chacara-madrugada-camponesa` (ou o que preferir)
4. Visibilidade: **Public** *(necessário para o Netlify gratuito)*
5. Clique em **"Create repository"**

### 2. Enviar os arquivos

```bash
# No terminal, dentro da pasta do projeto:
git init
git add .
git commit -m "🌿 Publicação inicial — Chácara Madrugada Camponesa"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/chacara-madrugada-camponesa.git
git push -u origin main
```

### 3. Conectar ao Netlify

1. Acesse https://app.netlify.com e faça login (pode usar conta GitHub)
2. Clique em **"Add new site" → "Import an existing project"**
3. Selecione **GitHub** e autorize o acesso
4. Escolha o repositório criado acima
5. Configurações de build:
   - **Base directory:** *(deixar em branco)*
   - **Build command:** *(deixar em branco)*
   - **Publish directory:** `.` *(ponto mesmo)*
6. Clique em **"Deploy site"**

### 4. Ativar Netlify Identity (autenticação do painel)

1. No painel Netlify, vá em **Site Settings → Identity**
2. Clique em **"Enable Identity"**
3. Em **Registration**, selecione **"Invite only"** ⚠️ *IMPORTANTE para segurança*
4. Em **External providers**, você pode adicionar login via Google (opcional)
5. Role até **Services → Git Gateway** e clique em **"Enable Git Gateway"**

### 5. Convidar os proprietários como usuários

1. Em **Identity → Invite users**
2. Digite o e-mail dos proprietários (Maria Clara, Orlando)
3. Eles receberão um e-mail para criar a senha
4. Após definir a senha, serão redirecionados automaticamente para `/admin/`

### 6. Configurar domínio personalizado (Registro.br)

1. No Netlify: **Site Settings → Domain management → Add custom domain**
2. Digite o domínio: `chacaramadrugadacamponesa.com.br`
3. Copie os **nameservers do Netlify** (ex: `dns1.p01.nsone.net`)
4. No Registro.br (https://registro.br), acesse o domínio do cliente
5. Em **Servidores DNS**, substitua pelos nameservers do Netlify
6. Aguarde até 48h para propagação

---

## 🔑 Como Usar o Painel Admin

1. Acesse `https://seu-site.netlify.app/admin/`
2. Faça login com e-mail e senha cadastrados
3. No menu lateral, clique na seção que deseja editar:
   - **🏡 Hero** → Alterar título, subtítulo e imagem de fundo
   - **📖 História** → Editar o texto e a foto da família
   - **⭐ Diferenciais** → Gerenciar os cards de destaque
   - **🏗️ Estruturas** → Adicionar/remover espaços e serviços (accordion)
   - **📸 Galeria** → Fazer upload de novas fotos
   - **💬 Depoimentos** → Adicionar avaliações de hóspedes
   - **📞 Contato** → Atualizar telefones, endereço e redes sociais
   - **📋 Regras** → Editar as regras de convivência
4. Após editar, clique em **"Publish"** (o site atualiza em ~1 minuto)

---

## ✅ Checklist Pré-Lançamento

- [ ] Adicionar logo real (`assets/images/logo.svg`)
- [ ] Adicionar favicon (`assets/images/favicon.ico`)
- [ ] Adicionar ícones PWA (`icon-192.png` e `icon-512.png`)
- [ ] Substituir todas as imagens placeholder pela fotos reais da chácara
- [ ] Atualizar `sitemap.xml` com o domínio final
- [ ] Atualizar `robots.txt` com o domínio final
- [ ] Atualizar URL canônica no `index.html` (meta tag `og:url` e `canonical`)
- [ ] Testar no mobile (iPhone e Android)
- [ ] Testar todos os links de WhatsApp
- [ ] Verificar o mapa do Google Maps
- [ ] Ativar Netlify Analytics (opcional, gratuito)
- [ ] Testar o painel admin com login real
- [ ] Configurar o domínio personalizado no Registro.br

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Função | Custo |
|---|---|---|
| GitHub | Repositório e versionamento | Gratuito |
| Netlify | Hospedagem + CDN + Deploy automático | Gratuito |
| Netlify Identity | Autenticação do painel admin | Gratuito |
| Git Gateway | Ponte entre Decap CMS e GitHub | Gratuito |
| Decap CMS | Painel de administração de conteúdo | Gratuito |
| Google Fonts | Fontes Cormorant Garant e Nunito | Gratuito |

**Custo total de servidor: R$ 0,00/mês** 🎉

---

## 📞 Suporte Técnico

Desenvolvido por: *[Seu nome / empresa]*  
Contato técnico: *[Seu e-mail / WhatsApp]*

---

*Última atualização: 2025*
