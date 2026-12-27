# THE AWARDS — Game Awards Simulator

Aplicação de cerimônias de premiação de games. Crie eventos, categorias e indicados, compartilhe a votação por código e apresente os resultados em uma tela cinematográfica.

## Tecnologias

- React, TypeScript e Vite
- Firebase Authentication anônima e Cloud Firestore (opcional)
- Lucide React
- CSS responsivo com suporte a movimento reduzido

## Executar localmente

```bash
npm install
npm run dev
```

Sem configuração Firebase, a aplicação funciona em modo local com `localStorage`. Esse modo serve para explorar e testar no mesmo navegador; os dados não são compartilhados entre dispositivos. Há um evento de exemplo com cinco categorias e indicados ilustrativos.

## Configurar Firebase

1. Crie um projeto no Firebase e um banco Cloud Firestore.
2. Em Authentication, habilite o provedor **Anonymous**.
3. Cadastre um app Web e copie as configurações para um arquivo `.env` baseado em `.env.example` (`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`). Para o GitHub Pages, cadastre esses mesmos seis valores em **Settings → Secrets and variables → Actions → Repository secrets**. O deploy agora falha com o nome dos secrets que faltarem, em vez de publicar silenciosamente uma versão sem sincronização.
4. Publique `firestore.rules` no Firestore Rules antes de habilitar participantes e `storage.rules` no Firebase Storage Rules para permitir upload de imagens.
5. Reinicie o servidor Vite. Os valores `VITE_*` são públicos no bundle; nunca coloque credenciais administrativas neles.

Os eventos vivem em `events/{eventId}` e seus votos em `events/{eventId}/votes/{categoryId}_{anonymousUid}`. A chave determinística permite um voto por identidade anônima e categoria, e transações impedem gravar quando o evento está fechado. Os totais são sincronizados via listener do Firestore. O editor aceita URLs e imagens locais; os arquivos são redimensionados para até 1800 px e convertidos para WebP. Com Firebase, são enviados ao Storage. Sem Firebase, são gravados localmente como dados no navegador.

## Segurança e limitações

Anonymous Auth dá uma identidade persistente no navegador, não uma identidade civil. Limpar os dados do navegador ou usar outro dispositivo cria outra identidade, portanto não impede uma pessoa de votar novamente. O código de quatro dígitos localiza um evento e não autentica o proprietário. As regras exigem que eventos sejam gravados pelo UID anônimo que os criou, mas não há recuperação de propriedade se esse UID for perdido. A interface atual permite abrir um evento por código; o proprietário pode editar o estado/categorias enquanto autenticado no dispositivo de origem.

O Firestore tem regras estritas para o UID do voto, existência de categoria/indicado e estado aberto. A regra confere o indicado dentro do documento do evento. O documento do evento é público para leitura, pois precisa ser localizado por código; os documentos de voto exigem autenticação anônima. Como a apuração em tempo real lê os documentos de votos, participantes autenticados conseguem ler nomes de votantes nessa versão. Não use nomes completos ou dados sensíveis. Para privacidade mais forte, recomenda-se separar contadores agregados e eliminar o nome dos documentos de voto.

O código de acesso é gerado aleatoriamente no cliente. Com apenas 10 mil códigos possíveis e sem serviço confiável de reserva, colisões simultâneas não podem ser impedidas com garantia no Firestore Rules. Revise códigos ao criar eventos compartilhados e não trate o código como segredo ou controle de acesso. Uma implantação com reserva atômica requer Cloud Function ou outro componente confiável, fora do escopo de hosting estático.

## GitHub Pages

O Vite usa `GITHUB_REPOSITORY` no GitHub Actions para definir o `base` do repositório. Configure secrets `VITE_FIREBASE_*` no repositório para a versão hospedada. Ative Pages em **Settings → Pages → GitHub Actions**. O workflow abaixo instala, compila e publica a pasta `dist` ao enviar para `main`.

Para este repositório, o endereço esperado é `https://marcelolamenza.github.io/game-awards/`. No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** como fonte. O workflow `.github/workflows/deploy.yml` publica automaticamente após cada push na branch `main`.

Para publicar manualmente, instale dependências e execute `npm run deploy` com Git e acesso ao repositório configurados.

## Limitações conhecidas

- Firebase é opcional. Sem ele, o modo local só persiste no navegador atual.
- Fotos usam URLs; Firebase Storage e upload/otimização de imagens não estão habilitados.
- A cerimônia tem controle de duração, pausa, retomada, anterior, avançar, reiniciar e sair. A alternância de áudio está preparada na interface, mas uma trilha sonora original ainda não está incluída.
- GitHub Pages é estático e não executa código privilegiado. Autorização e integridade dependem das regras do Firestore.
- Empates exibem todos os vencedores; categorias sem voto impedem começar a apresentação.
