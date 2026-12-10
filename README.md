# 🌐 Rodaki Web

<img width="1400" height="627" alt="image" src="https://github.com/user-attachments/assets/9d2c00bb-9fb2-4ade-8f5b-8682113c0ea4" />

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-0083fe?style=for-the-badge)
![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Google Maps](https://img.shields.io/badge/Google%20Maps-API-4285F4?style=for-the-badge&logo=googlemaps&logoColor=white)

> [!NOTE]
> 🚧 **Projeto em desenvolvimento ativo** — novas telas e funcionalidades (Planos, Cadastro/Login e Perfil) estão sendo construídas gradualmente.

Interface web da **Rodaki**, plataforma de mobilidade urbana para aluguel de bicicletas urbanas e patinetes elétricos compartilhados em Belo Horizonte.

## Tecnologias

- **Angular 22** (Standalone Components, Signals e Lazy Loading nas rotas)
- **Angular Material 22** & **Angular CDK**
- **Google Maps** (`@angular/google-maps` e `@googlemaps/js-api-loader`)
- **RxJS 7**
- **TypeScript 6**
- **SCSS**
- **Integração com API REST** (`HttpClient`)

## Funcionalidades implementadas

- **Página Inicial (`/home`)**: apresentação da plataforma, diferenciais, catálogo de veículos (Rodaki Bike Preta e Rodaki Patinete) e parceiros.
- **Mapa de Estações (`/station`)**:
  - Visualização interativa das estações no Google Maps com marcadores customizados (`MapAdvancedMarker`).
  - Busca por nome da estação ou bairro com `debounce`.
  - Lista horizontal de cards sincronizada com os pins do mapa, exibindo quantidade de bicicletas e patinetes disponíveis.
  - Feedback visual de carregamento e tela de erro (`ErrorFeedback`).

## Próximas funcionalidades (Roadmap)

- [ ] Tela de **Planos** (comparação de planos e seleção de assinatura)
- [ ] Fluxo de **Cadastro** e **Login** (autenticação com e-mail e senha)
- [ ] Tela de **Perfil** do usuário (gerenciamento da conta e plano ativo)

## Pré-requisitos

- **Node.js** e **npm**
- Chave da **Google Maps JavaScript API**
- Back-end [api-rodaki](https://github.com/luizfsb/api-rodaki) em execução (padrão `http://localhost:8080`)

## Como executar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Crie o arquivo de ambiente local a partir do exemplo:
   ```bash
   cp src/environments/environment.development.example.ts src/environments/environment.development.ts
   ```
   *(No Windows PowerShell: `Copy-Item src/environments/environment.development.example.ts src/environments/environment.development.ts`)*

3. Preencha o `src/environments/environment.development.ts`:
   ```ts
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:8080/api',
     googleMapsApiKey: 'SUA_CHAVE_GOOGLE_MAPS',
   };
   ```

4. Inicie o servidor de desenvolvimento:
   ```bash
   ng s
   ```
   Acesse em `http://localhost:4200`.

## Estrutura do projeto

```text
src/
├── app/
│   ├── models/                # Interfaces de domínio (StationModel, eventos)
│   ├── pages/
│   │   ├── home/              # Página inicial
│   │   └── station/           # Mapa, busca, cards e StationService
│   └── shared/                # Header, Footer e ErrorFeedback
└── environments/              # Configurações de ambiente
```
