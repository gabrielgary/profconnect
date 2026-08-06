# HIGH LEVEL DESIGN (HLD)
|COMPONENTE| TECNOLOGIA/FERRAMENTA| RESPONSABILIDADE|
|-------|------|------|
|  FRONTEND | ANGULAR, TAILWIND TYPESCRIPT  |  Interfaces  da plataforma web|
|  API GateWay | NESTJS, TYPESCRIPT  |  Regras de negocio, API, Segurança  |
|  Database | POSTGRES, REDIS   |  ACID, Cache, Transações |
|  ORM | TypeORM   |  Repository |
|  App Mobile | REACT NATIVE, TYPESCRIPT   |  Aplicavio mobile |
|  File Storage | S3   |  armazenamento de arquivos(imagens, documentos) |
|  Monitoramento | Prometheus & Grafana   |  Monitoramento de Metricas |
|  TESTES | Jest & Supertest   |  Testes Unitarios, de Integração e End-to-End |
| Real Time |  nestjs/Websocket | Comunicação  real time (message chamada e video chamada)