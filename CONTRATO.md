# Contrato de dados: site do cliente ↔ sistema do restaurante

Proposta para o colaborador confirmar. Todos os nomes em minúsculas, datas em ISO 8601.

## Estados
- Por destino (`cozinha`, `bar`): `novo` → `preparando` → `pronto` → `servido`.
- Reserva: `pendente`, `confirmada`, `recusada`, `chegou`, `faltou`.

## Pedido
| Campo | Tipo | Exemplo |
|---|---|---|
| id | texto (gerado pelo sistema) | "k3f9a" |
| restaurante | texto | "tasca-do-ze" |
| mesa | número | 5 |
| ronda | número | 1 |
| itens | lista | `[{id:"tz-2", nome:"Bacalhau à Brás", qtd:2, nota:"sem cebola", preco:520, destino:"cozinha"}]` |
| estados | objeto, só destinos presentes | `{cozinha:"novo", bar:"novo"}` |
| total | número (MT) | 1040 |
| criadoEm | data/hora | "2026-12-06T20:15:00Z" |

## Pontos de ligação (REST, JSON)
| Pedido | Caminho | Função |
|---|---|---|
| GET | /restaurantes/{r}/menu | pratos, preços, fotos, vídeos, alergénios |
| GET | /restaurantes/{r}/pedidos | pedidos abertos (o site filtra por mesa) |
| POST | /restaurantes/{r}/pedidos | cliente envia pedido |
| PATCH | /restaurantes/{r}/pedidos/{id} | corpo `{destino, estado}`, vem do painel |
| POST | /restaurantes/{r}/mesas/{n}/fechar | fecha a mesa |
| GET | /restaurantes/{r}/esgotados | lista de ids esgotados |
| POST | /restaurantes/{r}/esgotados/{pratoId} | alterna esgotado |
| GET/POST | /restaurantes/{r}/reservas | lista / cria reserva |
| PATCH | /restaurantes/{r}/reservas/{id} | corpo `{estado}` |

## Prato
`id, cat, nome, preco, desc, origem, ing[], alerg[], picante(0-3), como, destino("cozinha"|"bar"), foto, video`.

## Segurança mínima (a definir)
- QR por mesa com código assinado (`?r=...&mesa=5&c=...`), para ninguém pedir de fora.
- Limite de pedidos por mesa e por minuto.
- O painel exige login; o site do cliente só envia pedidos e lê o estado da sua mesa.

## Como ligar
No `api.js`, mudar `base:null` para o endereço do sistema real. Nada mais muda no site.
