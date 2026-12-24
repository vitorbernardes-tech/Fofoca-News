# Fofoca News

Fofoca News é um portal fictício de notícias e resenhas sobre o cotidiano de um grupo de amigos. O projeto foi criado como demonstração de front-end, com uma identidade visual própria e matérias temáticas apresentadas em formato de jornal.

## Funcionalidades

- Navegação entre página inicial, notícias, sobre e contato
- Cabeçalho e rodapé compartilhados em todas as páginas
- Menu de navegação responsivo para dispositivos móveis
- Tema claro e escuro, com preferência salva no navegador
- Layout responsivo para desktop e celular
- Páginas HTML semânticas com atributos de acessibilidade
- CSS modular, com estilos específicos para cada seção

## Tecnologias

- HTML5
- CSS3
- JavaScript
- LocalStorage

## Estrutura do projeto

```text
Fofoca-News/
├── components/
│   └── image.png
├── css/
│   ├── style.css
│   ├── noticias.css
│   ├── sobre.css
│   ├── contato.css
│   └── estilos das demais páginas
├── js/
│   └── script.js
├── pages/
│   ├── noticias.html
│   ├── sobre.html
│   ├── contato.html
│   ├── clonarcartao.html
│   ├── esquema.html
│   └── futdosamigos.html
└── index.html
```

## Executando localmente

Como o projeto utiliza apenas tecnologias web estáticas, não exige instalação de dependências.

1. Clone o repositório:

   ```bash
   git clone https://github.com/vitorbernardes-tech/Fofoca-News.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd Fofoca-News
   ```

3. Abra `index.html` no navegador ou execute um servidor local:

   ```bash
   python3 -m http.server 8000
   ```

4. Acesse `http://localhost:8000`.

## Páginas disponíveis

- **Início:** apresentação do portal e destaques das principais matérias
- **Notícias:** arquivo das reportagens principais
- **Sobre:** informações sobre a construção e a proposta do projeto
- **Contato:** canais fictícios e formulário de sugestão de pauta
- **Clonar Cartão:** reportagem humorística sobre calote e tentativas de pagamento
- **Esquema da Família Charles:** resenha fictícia sobre um esquema imobiliário
- **Fut dos Amigos:** cobertura da pelada da turma

> Todas as personagens, situações, empresas e informações de contato são fictícias e foram criadas para fins de entretenimento e demonstração.

## Autor

Desenvolvido por [Vitor de Castro Bernardes](https://github.com/vitorbernardes-tech).
