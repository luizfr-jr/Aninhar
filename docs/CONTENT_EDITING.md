# Edição de conteúdo

A edição diária acontece em **/admin**, sem alterar código nem depender de template bloqueado. Consulte [o guia do painel](ADMIN.md).

## O que pode ser editado

- Nome, título e descrição dos temas.
- Ordem de temas e tópicos.
- Texto integral dos tópicos.
- Imagem com texto alternativo e legenda.
- Vídeo aprovado do YouTube com título.
- Referências HTTPS.
- Título, apresentação e blocos de Sobre e Contato; e-mail de contato opcional.

Salvar cria/atualiza um rascunho. Abrir a prévia permite conferir texto, imagem e vídeo antes de publicar. A publicação promove a versão salva inteira para o site público.

## Arquivos iniciais e dados persistentes

`content/seed.json` contém os 11 temas e 79 seções originais e inicializa apenas bancos novos. Os identificadores são estáveis e usados em links como `#topic/higiene/banho-do-bebe-preparacao-e-seguranca`. Editar o título não deve mudar o identificador.

O contrato serializável está em `src/types/content.ts`. O servidor valida campos, tamanhos, identificadores únicos e URLs. Os dados em uso ficam em SQLite e os uploads na pasta `media` de `DATA_DIR`. Modificar o seed ou os arrays de referência não sobrescreve conteúdo já salvo pelo painel.

## Material ainda necessário

O repositório original continha apenas logotipos. Ainda faltam as imagens educativas do Napkin e os links exatos dos vídeos aprovados, incluindo o banho do recém-nascido de aproximadamente 11 minutos. Envie os arquivos pela biblioteca e associe-os aos tópicos; não use links presumidos.

Mantenha as orientações clínicas em texto também, para acessibilidade. Antes de publicar, confira a leitura no celular e a lista de [pontos de revisão clínica e editorial](CONTENT_REVIEW.md). A criação do painel e a reorganização visual não equivalem a validação médica.

## Biblioteca educativa e estrutura de leitura

A página pública `#materials` reúne automaticamente os vídeos válidos e as referências HTTPS dos tópicos da versão publicada. O mesmo material permanece associado à orientação de origem. Não há uma segunda base de dados a sincronizar.

1. Para vídeos, use o campo de vídeo de um tópico, informando o título e a URL exata aprovada pela equipe. O vídeo aparece também na biblioteca.
2. Para cartilhas, use uma referência com título descritivo e endereço HTTPS do PDF ou material institucional já autorizado para acesso público. Não utilize links privados ou sem autorização de publicação.
3. Para texto, separe parágrafos por uma linha em branco; listas editoriais podem usar um marcador `-` em cada linha. A apresentação dos testes de triagem neonatal e do calendário por idade reconhece os rótulos existentes sem reescrever as orientações.
4. Salve o rascunho, confira a prévia (incluindo `/?preview=1#materials`) e publique apenas após a revisão acadêmica.

Os textos existentes e os dados persistentes não foram alterados nesta revisão. A equipe ainda precisa fornecer os arquivos, links exatos e textos revisados antes de disponibilizá-los. Não houve inclusão de conteúdo clínico novo.
