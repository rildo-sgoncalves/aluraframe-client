# AluraFrame - Sistema de Negociações

Projeto desenvolvido durante o treinamento de **JavaScript Avançado I** da Alura, focado em Orientação a Objetos e conceitos fundamentais do desenvolvimento JavaScript moderno.

## Sobre o Projeto

Sistema web para cadastro e gerenciamento de negociações financeiras, permitindo registrar data, quantidade e valor de transações, com cálculo automático de volume e exibição em tabela.

## Conceitos Estudados

### Orientação a Objetos
- **Classes e Herança**: Implementação de classes ES6 com hierarquia de herança
- **Encapsulamento**: Uso de propriedades privadas com convenção `_propriedade`
- **Getters e Setters**: Controle de acesso a propriedades
- **Imutabilidade**: Utilização de `Object.freeze()` para criar objetos imutáveis
- **Classes Abstratas**: Simulação de métodos abstratos e classes não instanciáveis

### Padrão MVC (Model-View-Controller)
- **Models**: `Negociacao`, `ListaNegociacoes`, `Mensagem`
- **Views**: `View` (classe base), `NegociacoesView`, `MensagemView`
- **Controllers**: `NegociacaoController`

### Funções de Array e String
- **`map()`**: Transformação de arrays e geração dinâmica de HTML
- **`reduce()`**: Cálculo de totais e agregações
- **`forEach()`**: Iteração sobre elementos
- **`split()`**: Manipulação de strings para parsing de datas
- **`join()`**: Concatenação de arrays em strings
- **Spread Operator (`...`)**: Expansão de arrays

### Manipulação de Datas
- Conversão entre formatos de data (texto ↔ Date)
- Tratamento de timezones e diferenças de mês
- Validação de formatos com expressões regulares
- Helper class `DateHelper` com métodos estáticos

## Estrutura do Projeto

```
client/
├── index.html              # Interface principal
├── css/                    # Estilos Bootstrap
├── js/
│   ├── app/
│   │   ├── controllers/
│   │   │   └── NegociacaoController.js
│   │   ├── models/
│   │   │   ├── Negociacao.js
│   │   │   ├── ListaNegociacoes.js
│   │   │   └── Mensagem.js
│   │   ├── views/
│   │   │   ├── View.js
│   │   │   ├── NegociacoesView.js
│   │   │   └── MensagemView.js
│   │   └── helpers/
│   │       └── DateHelper.js
│   └── lib/
│       └── index.js
```

## Funcionalidades

- Cadastro de negociações (data, quantidade, valor)
- Cálculo automático de volume (quantidade × valor)
- Exibição de negociações em tabela
- Total acumulado de volume
- Mensagens de feedback ao usuário
- Validação de formulário
- Limpeza automática do formulário após inclusão

## Como Executar

1. Clone o repositório ou faça download dos arquivos
2. Abra o arquivo `index.html` em um navegador web moderno
3. Preencha os campos do formulário e clique em "Incluir"

Não há dependências externas além do Bootstrap (já incluído via CDN no HTML).

## Destaques Técnicos

### Herança
A classe `View` serve como classe base abstrata, com `NegociacoesView` e `MensagemView` estendendo seu comportamento:

```javascript
class View {
    _template(model) {
        throw new Error('O método template deve ser implementado');
    }
    update(model) {
        this._elemento.innerHTML = this._template(model);
    }
}
```

### Imutabilidade
A classe `Negociacao` utiliza `Object.freeze()` para prevenir alterações após a criação:

```javascript
constructor(data, quantidade, valor) {
    this._data = new Date(data);
    this._quantidade = quantidade;
    this._valor = valor;
    Object.freeze(this);
}
```

### Template Strings Dinâmicos
Uso intensivo de template literals com `map()` e `reduce()` para geração de HTML:

```javascript
${model.map(item => `<tr>...</tr>`).join('')}
```

## Prós e Contras da Herança

### Prós
- Reutilização de código entre `NegociacoesView` e `MensagemView`
- Padronização do comportamento de atualização
- Facilita manutenção e extensão

### Contras
- Acoplamento entre classes pai e filhas
- Hierarquias profundas podem dificultar compreensão
- Alternativas como composição podem ser mais flexíveis em alguns casos

## Aprendizados

Este projeto demonstra conceitos fundamentais de JavaScript moderno e boas práticas de arquitetura, servindo como base sólida para o desenvolvimento de aplicações web mais complexas.

---

**Alura** - Cursos online de tecnologia
