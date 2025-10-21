# 📧 Email Management System

Sistema de gerenciamento de emails com integração ao Microsoft Graph API, desenvolvido em TypeScript com arquitetura modular e escalável.

## 🚀 Funcionalidades

- ✅ **Busca de mensagens** por pasta, importância, endereço e categoria
- ✅ **Gerenciamento de pastas** do Outlook
- ✅ **Movimentação automática** de mensagens entre pastas
- ✅ **Monitoramento contínuo** com loop de verificação
- ✅ **Tipagem forte** com TypeScript
- ✅ **Arquitetura modular** com providers e interfaces

## 🏗️ Arquitetura

```
src/
├── providers/email/
│   ├── types/                    # Tipos da API Microsoft Graph
│   │   └── microsoft-graph.ts
│   ├── models/                    # Modelos de domínio
│   │   ├── message.ts
│   │   └── folder.ts
│   ├── interfaces/                # Contratos
│   │   └── email-interface.ts
│   └── implementations/        # Implementações
│       └── outlook-email-prodiver.ts
├── lib/
│   └── axios.ts                  # Configuração HTTP
├── env.ts                        # Variáveis de ambiente
└── main.ts                       # Ponto de entrada
```

## 🛠️ Tecnologias

- **TypeScript** - Tipagem estática
- **Node.js** - Runtime JavaScript
- **Axios** - Cliente HTTP
- **dotenv** - Gerenciamento de variáveis de ambiente
- **tsx** - Execução de TypeScript
- **Microsoft Graph API** - Integração com Outlook

## 📦 Instalação

1. **Clone o repositório**

```bash
git clone <repository-url>
cd email
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente**

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite o arquivo .env com suas credenciais
MICROSOFT_TOKEN=seu_token_aqui
FOLDER_TICKETS=id_da_pasta_chamados
FOLDER_TICKETS_OPENED=id_da_pasta_chamados_abertos
```

## 🔧 Configuração

### 1. Obter Token do Microsoft Graph

1. Acesse o [Azure Portal](https://portal.azure.com)
2. Registre uma nova aplicação
3. Configure as permissões necessárias:
   - `Mail.Read`
   - `Mail.ReadWrite`
4. Gere um token de acesso

### 2. Obter IDs das Pastas

Execute o comando para listar as pastas disponíveis:

```bash
npm run dev
```

Copie os IDs das pastas desejadas para o arquivo `.env`.

## 🚀 Uso

### Execução Básica

```bash
# Executar o sistema
npm run dev

# Executar em modo desenvolvimento
npm start
```

### Exemplos de Uso

```typescript
import { OutlookEmailProvider } from "./providers/email/implementations/outlook-email-prodiver";

const emailProvider = new OutlookEmailProvider();

// Buscar todas as mensagens
const messages = await emailProvider.fetchAllMessages();

// Buscar mensagens por importância
const importantMessages = await emailProvider.fetchAllByImportance("high");

// Buscar mensagens de uma pasta específica
const folderMessages = await emailProvider.fetchAllByFolderId("folder-id");

// Mover mensagem para outra pasta
await emailProvider.moveMessageToFolder("message-id", "destination-folder-id");
```

## 📋 Scripts Disponíveis

```json
{
  "start": "tsx src/main.ts",        # Executar aplicação
  "dev": "tsx src/main.ts",          # Modo desenvolvimento
  "test-token": "tsx src/test-token.ts"  # Testar token
}
```

## 🔄 Fluxo de Funcionamento

1. **Inicialização**: Carrega variáveis de ambiente e configurações
2. **Loop de Monitoramento**: Verifica mensagens na pasta de origem a cada 5 segundos
3. **Processamento**: Move automaticamente mensagens para pasta de destino
4. **Logs**: Registra todas as operações realizadas

## 🏛️ Padrões Arquiteturais

### Provider Pattern

- **Interface**: Define contrato para providers de email
- **Implementação**: OutlookEmailProvider para Microsoft Graph
- **Extensibilidade**: Fácil adição de novos providers (Gmail, Yahoo, etc.)

### Repository Pattern

- **Separação de responsabilidades**: Lógica de negócio separada da API
- **Conversão de dados**: API responses → Domain models
- **Abstração**: Interface única para diferentes provedores

## 🔒 Segurança

- ✅ **Variáveis de ambiente** para credenciais
- ✅ **Gitignore** configurado para arquivos sensíveis
- ✅ **Tokens seguros** não expostos no código
- ✅ **Validação de entrada** com TypeScript

## 🚀 Próximos Passos

- [ ] **Interface web** para gerenciamento
- [ ] **Dashboard** com métricas
- [ ] **Filtros avançados** para mensagens
- [ ] **Notificações** em tempo real
- [ ] **Backup automático** de mensagens
- [ ] **Integração com outros provedores** (Gmail, Yahoo)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

**Lucas Fernando Quinato de Camargo**

- Email: lfqcamargo@email.com
- LinkedIn: [Seu LinkedIn]

---

⭐ **Se este projeto foi útil, considere dar uma estrela!**
