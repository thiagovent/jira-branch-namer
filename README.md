# jira-branch-namer
Uma extensão para Chrome que agiliza o fluxo de trabalho de desenvolvedores ao automatizar a criação de nomes de branches Git a partir de chamados no Jira.

# How to Use
Simply install it in your browser by visiting the [Chrome Web Store](https://chromewebstore.google.com/detail/jira-branch-namer/ifihjdmoplbpbplegiphgmfbbmcfbeam)

# How it Works

## Identificação Inteligente de Tipo
A extensão analisa automaticamente o tipo do chamado para definir o prefixo ideal:
- feature/: Aplicado automaticamente se o tipo do chamado for "Story".
- bugfix/: Aplicado para todos os outros tipos de chamados.

## Formatação de Texto Automatizada
O nome da branch é gerado combinando o prefixo, a chave do chamado (ID) e o título (summary). O processo de limpeza inclui:
- Remoção de Acentos: Converte caracteres como "ã" ou "é" para suas versões básicas.
- Kebab-case: Substitui espaços e caracteres especiais por hífens.
- Limpeza de Hífens Duplos: Garante que o nome não contenha hífens repetidos (--).
- Lowercase: Todo o texto é convertido para letras minúsculas.

### Exemplo:
Chamado: `PROJ-123`
Título: `Ajustar erro de Conexão!`
Resultado: `bugfix/PROJ-123-ajustar-erro-de-conexao`

## Compatibilidade
Compatível com o Jira versão 8.20, utilizando os seletores oficiais de elementos da interface (key-val, summary-val, etc.).