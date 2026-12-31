# Artear Club — Fluxograma de Funcionamento

> Fluxo funcional de referência para o MVP. Os diagramas representam o comportamento esperado, não integrações já ativas.
>
> **Modo da primeira etapa:** demonstração 100% simbólica. Pagamento, autenticação, mensagens, ingressos e check-in são simulados. Nenhuma cobrança, comunicação ou validação real acontece.

## 1. Visão geral do sistema

```mermaid
flowchart TD
    A([Pessoa acessa o Artear Club]) --> B[Explora experiências e eventos]
    B --> C{Escolhe um evento?}
    C -- Não --> B
    C -- Sim --> D[Consulta detalhes, sessão, preço e vagas]
    D --> E{Evento disponível?}
    E -- Não --> F[Visualiza esgotado / encerrado]
    F --> G{Deseja entrar na lista de espera?}
    G -- Sim --> H[Simula autenticação]
    H --> I[Entra na fila FIFO demonstrativa]
    G -- Não --> B
    I --> J[Recebe oportunidade simulada]
    J --> K{Aceita dentro de 1 hora simulada?}
    K -- Não --> L[Oportunidade expira; permanece na fila]
    L --> I
    K -- Sim --> M[Segue para checkout demonstrativo]
    E -- Sim --> N[Seleciona quantidade de ingressos]
    N --> O[Informa dados fictícios de cada participante]
    O --> P[Validação simbólica: campos, idade e regras]
    P --> Q{Dados válidos?}
    Q -- Não --> O
    Q -- Sim --> R[Reserva vagas por 10 minutos simulados]
    R --> S[Pagamento Pix simulado]
    S --> T{Resultado de pagamento escolhido no simulador}
    T -- Pendente --> U[Aguarda confirmação simulada]
    U --> T
    T -- Expirado / falhou --> V[Reserva expira e vagas retornam]
    V --> D
    T -- Pago --> W[Reserva confirmada no cenário de demonstração]
    W --> X[Emite ingressos e QR Codes fictícios]
    X --> Y[Mostra confirmação e endereço demonstrativo]
    Y --> Z[Exibe área do cliente e histórico]
    Z --> AA[Dia do evento: operador abre check-in]
    AA --> AB[Escaneia ou informa código fictício]
    AB --> AC{Ingresso simulado válido?}
    AC -- Não --> AD[Mostra motivo: inválido, cancelado ou já utilizado]
    AC -- Sim --> AE[Confirma presença simulada]
    AE --> AF([Check-in concluído])
```

## 2. Jornada de compra — etapa por etapa

```mermaid
sequenceDiagram
    actor Cliente
    participant Site as Experiência Artear
    participant Demo as Motor de Simulação
    participant Conta as Conta demonstrativa
    Cliente->>Site: Abre evento
    Site->>Demo: Carrega catálogo fictício
    Demo-->>Site: Evento, sessão, preço e capacidade simulados
    Cliente->>Site: Escolhe ingressos e participantes
    Site->>Demo: Valida dados fictícios e regra 18+
    Demo-->>Site: Resultado da validação
    Cliente->>Site: Confirma intenção de compra
    Site->>Demo: Cria hold simulado de 10 minutos
    Demo-->>Site: Reserva temporária demonstrativa
    Site->>Cliente: Exibe Pix fictício e controles de cenário
    Cliente->>Site: Seleciona pago, pendente, falha ou expiração
    Site->>Demo: Atualiza cenário de pagamento
    alt Pagamento simulado aprovado
        Demo-->>Site: Reserva demonstrativa confirmada
        Site->>Conta: Gera tickets e QR Codes fictícios
        Conta-->>Site: Ingressos demonstrativos
        Site-->>Cliente: Confirmação visual
    else Pagamento pendente
        Demo-->>Site: Mantém reserva até o relógio simulado
        Site-->>Cliente: Estado aguardando
    else Falha ou expiração
        Demo-->>Site: Libera hold simulado
        Site-->>Cliente: Informa que a reserva não foi concluída
    end
```

## 3. Jornada da proprietária — gestão do evento

```mermaid
flowchart TD
    A([Proprietária entra no painel demonstrativo]) --> B[Abre visão geral]
    B --> C{Criar ou duplicar evento?}
    C -- Criar --> D[Preenche dados do evento]
    C -- Duplicar --> E[Seleciona evento existente]
    E --> F[Copia conteúdo e identidade visual; não copia transações]
    D --> G[Configura sessões, preço, capacidade e regras]
    F --> G
    G --> H[Personaliza página com blocos, imagens, cores e parceiros]
    H --> I[Pré-visualiza em celular e desktop]
    I --> J{Aprovou a apresentação?}
    J -- Não --> H
    J -- Sim --> K[Publica no ambiente de demonstração]
    K --> L[Acompanha reservas, participantes e capacidade simuladas]
    L --> M[Consulta estados de pagamento simulados]
    M --> N[Opera lista de espera demonstrativa]
    N --> O[Abre modo check-in]
    O --> P[Consulta presença e ocorrências simuladas]
    P --> Q([Finaliza demonstração])
```

## 4. Estados da reserva e do pagamento

```mermaid
stateDiagram-v2
    [*] --> Rascunho
    Rascunho --> AguardandoPagamento: cria reserva e hold
    AguardandoPagamento --> Confirmada: pagamento simulado aprovado
    AguardandoPagamento --> Expirada: tempo simulado termina e cenário não pago
    AguardandoPagamento --> EmReconciliação: resultado ambíguo simulado
    EmReconciliação --> Confirmada: consulta simulada confirma pago
    EmReconciliação --> Expirada: consulta simulada confirma não pago
    Confirmada --> Cancelada: cancelamento permitido no cenário
    Confirmada --> ReembolsoPendente: solicita reembolso simulado
    ReembolsoPendente --> Reembolsada: PSP fictício confirma
    Expirada --> [*]
    Cancelada --> [*]
    Reembolsada --> [*]
```

**Regra de produto preservada na simulação:** em produção, o sistema não libera capacidade por mera passagem de tempo sem consultar o PSP. Na demonstração, o simulador representa explicitamente a resposta fictícia do provedor e deixa visível que não há consulta externa.

## 5. Jornada de lista de espera

```mermaid
flowchart TD
    A[Evento demonstrativo esgotado] --> B[Cliente autentica simbolicamente]
    B --> C[Entra na fila FIFO]
    C --> D[Lista privada: sem posição ou tamanho exibidos]
    D --> E[Vagas são abertas no simulador]
    E --> F[Motor escolhe próximos elegíveis na ordem]
    F --> G[Cria ofertas para até o número de vagas]
    G --> H[Inicia janela demonstrativa de 1 hora]
    H --> I{Cliente conclui checkout?}
    I -- Sim --> J[Compra de 1 ingresso]
    I -- Não --> K[Oferta expira]
    K --> L[Cliente continua na fila]
    J --> M[Próximo ciclo só após todos elegíveis terem oportunidade]
    L --> M
```

## 6. Operação de check-in

```mermaid
flowchart TD
    A[Operador abre evento] --> B[Seleciona modo de check-in]
    B --> C[Lê QR fictício ou digita código de demonstração]
    C --> D[Simulador localiza ingresso]
    D --> E{Código existe e pertence ao evento?}
    E -- Não --> F[Recusa: código desconhecido]
    E -- Sim --> G{Estado do ingresso}
    G -- Cancelado / reembolsado / substituído --> H[Recusa: ingresso sem validade]
    G -- Já utilizado --> I[Recusa: check-in já realizado]
    G -- Válido --> J[Confirma check-in]
    J --> K[Atualiza presença e indicadores]
    F --> L([Fim])
    H --> L
    I --> L
    K --> L
```

## 7. O que é real e o que é simbólico na primeira etapa

| Recurso | Primeira etapa | Não acontece |
|---|---|---|
| Login/OTP | Código demonstrativo e sessão simulada | SMS, WhatsApp ou e-mail real |
| Cadastro | Dados fictícios e validação de campos/regras | Coleta de CPF real ou dados reais de clientes |
| Pagamento | Pix visual fictício e estados controláveis | Cobrança, QR Pix válido ou movimentação financeira |
| Reserva | Capacidade e prazo em relógio de demonstração | Bloqueio em banco de produção |
| Ingresso | Cartão e QR de demonstração | Credencial válida na porta |
| Mensagens | Prévia de WhatsApp/e-mail | Envio externo |
| Lista de espera | FIFO e relógio simulados | Notificação real |
| Check-in | Leitura/código fictício e estado local | Controle de acesso real |
| Administração | CRUD e indicadores de dados de demonstração | Operação comercial real |

## 8. Critérios de validação da demonstração

- Percorrer o fluxo feliz de compra até o check-in.
- Testar campos obrigatórios, CPF de demonstração, idade inferior a 18 anos e participante elegível.
- Testar capacidade disponível, esgotada e concorrência simulada.
- Testar pagamento aprovado, pendente, falho, expirado e resultado ambíguo.
- Testar cancelamento individual e preservação dos outros ingressos.
- Testar substituição de participante e invalidação do QR anterior.
- Testar fila FIFO, oferta de uma hora, perda da janela e reentrada no fim.
- Testar QR desconhecido, cancelado, substituído, já utilizado e válido.
- Validar todos os fluxos em viewport móvel e desktop.
- Exibir sempre um aviso persistente de **AMBIENTE DE DEMONSTRAÇÃO — DADOS E OPERAÇÕES FICTÍCIOS**.

## 9. Relação com os demais documentos

- Requisitos e decisões: [ESCOPO-PRODUTO.md](./ESCOPO-PRODUTO.md).
- Contratos propostos: [CONTRATOS-API-E-FLUXOS.md](./CONTRATOS-API-E-FLUXOS.md).
- Entidades e estados: [MODELAGEM-DE-DADOS.md](./MODELAGEM-DE-DADOS.md).
- Arquitetura candidata: [ARQUITETURA-TECNICA.md](./ARQUITETURA-TECNICA.md).
- Orientação para implementação: [GUIA-DE-PROGRAMACAO-IA.md](./GUIA-DE-PROGRAMACAO-IA.md).
