import{a as ae}from"./chunk-3Z3LZI4X.js";import"./chunk-JBVYPJGR.js";import{b as K}from"./chunk-S2IKCCLA.js";import{b as ee}from"./chunk-R7T5PD5C.js";import{a as X}from"./chunk-DGTLRONF.js";import{a as U,b as Z}from"./chunk-OBIDNM6S.js";import{a as $}from"./chunk-QSMPUWWU.js";import"./chunk-ZRBHEYYO.js";import{b as V,c as j,d as J,e as Y}from"./chunk-7G6DPTR2.js";import{c as G,f as q}from"./chunk-U33OJHDB.js";import{i as O,k as N}from"./chunk-4FBVRQPL.js";import{$a as P,Fa as W,Hb as L,Ja as k,Lb as H,P as A,Pa as u,Ta as z,Va as I,W as B,Wa as w,X as D,Xa as y,Ya as n,Za as t,_a as h,db as F,eb as g,mb as i,nb as c,o as M,ob as E,rb as _,sa as R,sb as C,ub as v,wa as e,xb as Q,yb as x}from"./chunk-FHRJT5YS.js";import"./chunk-EQDQRRRY.js";var S=`
  classDef l fill:#ECEFF1,stroke:#90A4AE,color:#1B1F3B
  classDef n fill:#E8EAF6,stroke:#5C6BC0,color:#1B1F3B
  classDef e fill:#FFF3E0,stroke:#E65100,color:#1B1F3B
  classDef k fill:#3F51B5,stroke:#283593,color:#fff`,m={strategies:{label:"AWS Prescriptive Guidance \u2014 Estrat\xE9gias de migra\xE7\xE3o (7 Rs)",url:"https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html"},strangler:{label:"Padr\xE3o Strangler Fig",url:"https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html"},dms:{label:"AWS Database Migration Service",url:"https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html"},fargate:{label:"Amazon ECS com AWS Fargate",url:"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html"},apigw:{label:"Amazon API Gateway",url:"https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html"},m2:{label:"AWS Mainframe Modernization",url:"https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html"},sfn:{label:"AWS Step Functions",url:"https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html"},eb:{label:"Amazon EventBridge",url:"https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html"},msk:{label:"Amazon MSK (Kafka gerenciado)",url:"https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html"},beanstalk:{label:"AWS Elastic Beanstalk",url:"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html"},sqs:{label:"Amazon SQS (filas e DLQ)",url:"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html"},lambda:{label:"AWS Lambda",url:"https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"},ec2:{label:"Amazon EC2 Auto Scaling",url:"https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"},s3:{label:"Classes de armazenamento do Amazon S3",url:"https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"},athena:{label:"Amazon Athena",url:"https://docs.aws.amazon.com/athena/latest/ug/what-is.html"},cf:{label:"S3 privado com CloudFront (OAC)",url:"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"}},te={1:{pattern:"Strangler Fig + Anti-Corruption Layer",why:"Sistema cr\xEDtico e de alto risco n\xE3o se reescreve de uma vez. Uma fachada (API Gateway) roteia cada funcionalidade para o legado ou para o novo servi\xE7o; o tr\xE1fego migra aos poucos e o legado \xE9 desligado quando n\xE3o recebe mais chamadas.",arch:`flowchart TB
  U["Canais e clientes"]:::e --> GW["API Gateway<br/>fachada de roteamento"]:::k
  subgraph HOJE["Hoje \xB7 on-premises"]
    M["Mon\xF3lito .NET Framework 4.6"]:::l --> DB1[("SQL Server")]:::l
  end
  subgraph ALVO["Alvo \xB7 AWS"]
    S1["Microsservi\xE7o Cadastro<br/>.NET em ECS Fargate"]:::n --> DB2[("RDS PostgreSQL<br/>Multi-AZ")]:::n
  end
  GW -- "rotas j\xE1 migradas" --> S1
  GW -- "demais rotas" --> M
  DB1 -. "DMS \xB7 CDC cont\xEDnuo" .-> DB2
${S}`,refs:[m.strangler,m.apigw,m.fargate,m.dms]},2:{pattern:"Batch \u2192 fluxo orientado a eventos",why:"O processamento noturno em lote vira um fluxo de eventos: cada arquivo recebido dispara a concilia\xE7\xE3o, em paralelo e com reprocessamento. Em mainframe, avaliar antes entre replatform automatizado e reescrita por dom\xEDnio.",arch:`flowchart TB
  MF["Mainframe COBOL/JCL<br/>exporta arquivos"]:::l --> S3A[("S3 \xB7 \xE1rea de entrada")]:::n
  S3A -- "evento de objeto criado" --> EB["EventBridge"]:::k
  EB --> SF["Step Functions<br/>orquestra a concilia\xE7\xE3o"]:::k
  SF --> L1["Lambda \xB7 validar e normalizar"]:::n
  SF --> L2["Lambda \xB7 conciliar"]:::n
  L2 --> K["T\xF3pico Kafka (MSK)<br/>eventos de diverg\xEAncia"]:::n
  L2 --> S3B[("S3 \xB7 resultados")]:::n
  K --> C["Consumidores<br/>contabilidade e alertas"]:::e
${S}`,refs:[m.m2,m.sfn,m.eb,m.msk]},3:{pattern:"Replatform (ajuste m\xEDnimo, ganho operacional)",why:"A aplica\xE7\xE3o Java continua igual, mas passa a rodar em plataforma gerenciada: o banco vira RDS e o front passa a ser entregue por CDN. Menos opera\xE7\xE3o, mais escala, sem mexer em regra de neg\xF3cio.",arch:`flowchart TB
  U["Usu\xE1rios"]:::e --> CF["CloudFront<br/>HTTPS e cache"]:::k
  CF --> ALB["Application Load Balancer"]:::n
  subgraph VPC["VPC \xB7 sub-redes privadas"]
    ALB --> EB["Elastic Beanstalk<br/>Java (Auto Scaling)"]:::n
    EB --> RDS[("RDS Multi-AZ")]:::n
  end
  EB --> CW["CloudWatch<br/>logs e alarmes"]:::e
${S}`,refs:[m.beanstalk,m.cf,m.ec2]},4:{pattern:"Serverless + fila com DLQ",why:"Scripts agendados em servidor viram fun\xE7\xF5es que rodam sob demanda. A fila absorve picos e isola falhas; mensagens que falham repetidamente v\xE3o para uma DLQ para an\xE1lise.",arch:`flowchart TB
  SCH["EventBridge Scheduler<br/>substitui o cron"]:::k --> L1["Lambda \xB7 preparar envios"]:::n
  API["Sistemas de origem"]:::e --> L1
  L1 --> Q["SQS<br/>fila de envio"]:::k
  Q --> L2["Lambda \xB7 enviar"]:::n
  L2 --> SES["SES \xB7 e-mail"]:::n
  L2 --> SNS["SNS \xB7 SMS e push"]:::n
  Q -. "falhas repetidas" .-> DLQ["SQS \xB7 DLQ"]:::l
${S}`,refs:[m.lambda,m.sqs,m.eb]},5:{pattern:"Retire (desativar com seguran\xE7a)",why:"Nem todo sistema deve ser migrado. Antes de desligar: confirmar que n\xE3o h\xE1 consumidores, redirecionar o tr\xE1fego, arquivar o que a reten\xE7\xE3o exige e monitorar ap\xF3s o desligamento.",arch:`flowchart LR
  U["Usu\xE1rios"]:::e --> DNS["DNS"]:::k
  DNS -- "antes" --> OLD["Intranet antiga<br/>ASP cl\xE1ssico"]:::l
  DNS == "depois" ==> NEW["Nova intranet"]:::n
  OLD -. "dados exigidos por reten\xE7\xE3o" .-> S3[("S3 \xB7 arquivo")]:::n
  OLD --> OFF["Servidor desligado<br/>ap\xF3s per\xEDodo de observa\xE7\xE3o"]:::l
${S}`,refs:[m.strategies,m.s3]},6:{pattern:"Rehost (lift-and-shift) e depois otimizar",why:"Quando o prazo \xE9 curto ou o produto tem restri\xE7\xF5es de licen\xE7a, o primeiro passo \xE9 mover como est\xE1. O ganho vem em seguida: Auto Scaling, backups gerenciados e, depois de estabilizar, refatora\xE7\xE3o por partes.",arch:`flowchart TB
  U["Usu\xE1rios"]:::e --> ALB["Application Load Balancer"]:::k
  subgraph AZ1["Zona de disponibilidade A"]
    E1["EC2 \xB7 Motor de Regras"]:::n
  end
  subgraph AZ2["Zona de disponibilidade B"]
    E2["EC2 \xB7 Motor de Regras"]:::n
  end
  ALB --> E1
  ALB --> E2
  E1 --> DB[("RDS for Oracle<br/>Multi-AZ")]:::n
  E2 --> DB
${S}`,refs:[m.strategies,m.ec2]},7:{pattern:"Retire com arquivamento consult\xE1vel",why:"Os dados hist\xF3ricos precisam existir por obriga\xE7\xE3o regulat\xF3ria, mas o sistema n\xE3o. Exporta-se para armazenamento barato e frio e mant\xE9m-se uma forma de consulta pontual.",arch:`flowchart LR
  DB2[("DB2 legado")]:::l -- "exporta\xE7\xE3o" --> S3[("S3 \xB7 formato colunar")]:::n
  S3 -- "ciclo de vida" --> GL[("S3 Glacier")]:::n
  A["Auditor"]:::e --> ATH["Athena<br/>consulta SQL sob demanda"]:::k
  ATH --> S3
${S}`,refs:[m.s3,m.athena]}};var f=`
  classDef l fill:#ECEFF1,stroke:#90A4AE,color:#1B1F3B
  classDef n fill:#E8EAF6,stroke:#5C6BC0,color:#1B1F3B
  classDef e fill:#FFF3E0,stroke:#E65100,color:#1B1F3B
  classDef k fill:#3F51B5,stroke:#283593,color:#fff`,d={strategies:{label:"AWS Prescriptive Guidance \u2014 Migration strategies (7 Rs)",url:"https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html"},strangler:{label:"Strangler Fig pattern",url:"https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html"},dms:{label:"AWS Database Migration Service",url:"https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html"},fargate:{label:"Amazon ECS with AWS Fargate",url:"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html"},apigw:{label:"Amazon API Gateway",url:"https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html"},m2:{label:"AWS Mainframe Modernization",url:"https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html"},sfn:{label:"AWS Step Functions",url:"https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html"},eb:{label:"Amazon EventBridge",url:"https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html"},msk:{label:"Amazon MSK (managed Kafka)",url:"https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html"},beanstalk:{label:"AWS Elastic Beanstalk",url:"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html"},sqs:{label:"Amazon SQS (queues and DLQ)",url:"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html"},lambda:{label:"AWS Lambda",url:"https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"},ec2:{label:"Amazon EC2 Auto Scaling",url:"https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"},s3:{label:"Amazon S3 storage classes",url:"https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"},athena:{label:"Amazon Athena",url:"https://docs.aws.amazon.com/athena/latest/ug/what-is.html"},cf:{label:"Private S3 with CloudFront (OAC)",url:"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"}},re={1:{pattern:"Strangler Fig + Anti-Corruption Layer",why:"A critical, high-risk system is not rewritten all at once. A facade (API Gateway) routes each feature to the legacy system or to the new service; traffic migrates gradually and the legacy system is shut down when it no longer receives calls.",arch:`flowchart TB
  U["Channels and clients"]:::e --> GW["API Gateway<br/>routing facade"]:::k
  subgraph HOJE["Today \xB7 on-premises"]
    M[".NET Framework 4.6 monolith"]:::l --> DB1[("SQL Server")]:::l
  end
  subgraph ALVO["Target \xB7 AWS"]
    S1["Registry microservice<br/>.NET on ECS Fargate"]:::n --> DB2[("RDS PostgreSQL<br/>Multi-AZ")]:::n
  end
  GW -- "already migrated routes" --> S1
  GW -- "remaining routes" --> M
  DB1 -. "DMS \xB7 continuous CDC" .-> DB2
${f}`,refs:[d.strangler,d.apigw,d.fargate,d.dms]},2:{pattern:"Batch \u2192 event-driven flow",why:"The nightly batch processing becomes an event flow: each received file triggers the reconciliation, in parallel and with reprocessing. On a mainframe, first evaluate automated replatforming versus a rewrite by domain.",arch:`flowchart TB
  MF["COBOL/JCL mainframe<br/>exports files"]:::l --> S3A[("S3 \xB7 inbound area")]:::n
  S3A -- "object created event" --> EB["EventBridge"]:::k
  EB --> SF["Step Functions<br/>orchestrates the reconciliation"]:::k
  SF --> L1["Lambda \xB7 validate and normalize"]:::n
  SF --> L2["Lambda \xB7 reconcile"]:::n
  L2 --> K["Kafka topic (MSK)<br/>discrepancy events"]:::n
  L2 --> S3B[("S3 \xB7 results")]:::n
  K --> C["Consumers<br/>accounting and alerts"]:::e
${f}`,refs:[d.m2,d.sfn,d.eb,d.msk]},3:{pattern:"Replatform (minimal change, operational gain)",why:"The Java application stays the same, but now runs on a managed platform: the database becomes RDS and the front end is delivered by a CDN. Less operation, more scale, without touching business rules.",arch:`flowchart TB
  U["Users"]:::e --> CF["CloudFront<br/>HTTPS and cache"]:::k
  CF --> ALB["Application Load Balancer"]:::n
  subgraph VPC["VPC \xB7 private subnets"]
    ALB --> EB["Elastic Beanstalk<br/>Java (Auto Scaling)"]:::n
    EB --> RDS[("RDS Multi-AZ")]:::n
  end
  EB --> CW["CloudWatch<br/>logs and alarms"]:::e
${f}`,refs:[d.beanstalk,d.cf,d.ec2]},4:{pattern:"Serverless + queue with DLQ",why:"Scheduled scripts on a server become functions that run on demand. The queue absorbs spikes and isolates failures; messages that fail repeatedly go to a DLQ for analysis.",arch:`flowchart TB
  SCH["EventBridge Scheduler<br/>replaces cron"]:::k --> L1["Lambda \xB7 prepare deliveries"]:::n
  API["Source systems"]:::e --> L1
  L1 --> Q["SQS<br/>delivery queue"]:::k
  Q --> L2["Lambda \xB7 send"]:::n
  L2 --> SES["SES \xB7 email"]:::n
  L2 --> SNS["SNS \xB7 SMS and push"]:::n
  Q -. "repeated failures" .-> DLQ["SQS \xB7 DLQ"]:::l
${f}`,refs:[d.lambda,d.sqs,d.eb]},5:{pattern:"Retire (decommission safely)",why:"Not every system should be migrated. Before shutting down: confirm there are no consumers, redirect traffic, archive what retention requires and monitor after the shutdown.",arch:`flowchart LR
  U["Users"]:::e --> DNS["DNS"]:::k
  DNS -- "before" --> OLD["Old intranet<br/>classic ASP"]:::l
  DNS == "after" ==> NEW["New intranet"]:::n
  OLD -. "data required by retention" .-> S3[("S3 \xB7 archive")]:::n
  OLD --> OFF["Server shut down<br/>after an observation period"]:::l
${f}`,refs:[d.strategies,d.s3]},6:{pattern:"Rehost (lift-and-shift), then optimize",why:"When the deadline is short or the product has license restrictions, the first step is to move as is. The gain comes next: Auto Scaling, managed backups and, once stable, refactoring in parts.",arch:`flowchart TB
  U["Users"]:::e --> ALB["Application Load Balancer"]:::k
  subgraph AZ1["Availability zone A"]
    E1["EC2 \xB7 Rules Engine"]:::n
  end
  subgraph AZ2["Availability zone B"]
    E2["EC2 \xB7 Rules Engine"]:::n
  end
  ALB --> E1
  ALB --> E2
  E1 --> DB[("RDS for Oracle<br/>Multi-AZ")]:::n
  E2 --> DB
${f}`,refs:[d.strategies,d.ec2]},7:{pattern:"Retire with queryable archiving",why:"The historical data must exist for regulatory reasons, but the system does not. It is exported to cheap, cold storage and a way to run ad hoc queries is kept.",arch:`flowchart LR
  DB2[("Legacy DB2")]:::l -- "export" --> S3[("S3 \xB7 columnar format")]:::n
  S3 -- "lifecycle" --> GL[("S3 Glacier")]:::n
  A["Auditor"]:::e --> ATH["Athena<br/>on-demand SQL query"]:::k
  ATH --> S3
${f}`,refs:[d.s3,d.athena]}};var b=`
  classDef l fill:#ECEFF1,stroke:#90A4AE,color:#1B1F3B
  classDef n fill:#E8EAF6,stroke:#5C6BC0,color:#1B1F3B
  classDef e fill:#FFF3E0,stroke:#E65100,color:#1B1F3B
  classDef k fill:#3F51B5,stroke:#283593,color:#fff`,p={strategies:{label:"AWS Prescriptive Guidance \u2014 Estrategias de migraci\xF3n (7 Rs)",url:"https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html"},strangler:{label:"Patr\xF3n Strangler Fig",url:"https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html"},dms:{label:"AWS Database Migration Service",url:"https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html"},fargate:{label:"Amazon ECS con AWS Fargate",url:"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html"},apigw:{label:"Amazon API Gateway",url:"https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html"},m2:{label:"AWS Mainframe Modernization",url:"https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html"},sfn:{label:"AWS Step Functions",url:"https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html"},eb:{label:"Amazon EventBridge",url:"https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html"},msk:{label:"Amazon MSK (Kafka gestionado)",url:"https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html"},beanstalk:{label:"AWS Elastic Beanstalk",url:"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html"},sqs:{label:"Amazon SQS (colas y DLQ)",url:"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html"},lambda:{label:"AWS Lambda",url:"https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"},ec2:{label:"Amazon EC2 Auto Scaling",url:"https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"},s3:{label:"Clases de almacenamiento de Amazon S3",url:"https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"},athena:{label:"Amazon Athena",url:"https://docs.aws.amazon.com/athena/latest/ug/what-is.html"},cf:{label:"S3 privado con CloudFront (OAC)",url:"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"}},oe={1:{pattern:"Strangler Fig + Anti-Corruption Layer",why:"Un sistema cr\xEDtico y de alto riesgo no se reescribe de una vez. Una fachada (API Gateway) enruta cada funcionalidad al sistema heredado o al nuevo servicio; el tr\xE1fico migra poco a poco y el heredado se apaga cuando ya no recibe llamadas.",arch:`flowchart TB
  U["Canales y clientes"]:::e --> GW["API Gateway<br/>fachada de enrutamiento"]:::k
  subgraph HOJE["Hoy \xB7 on-premises"]
    M["Monolito .NET Framework 4.6"]:::l --> DB1[("SQL Server")]:::l
  end
  subgraph ALVO["Destino \xB7 AWS"]
    S1["Microservicio Registro<br/>.NET en ECS Fargate"]:::n --> DB2[("RDS PostgreSQL<br/>Multi-AZ")]:::n
  end
  GW -- "rutas ya migradas" --> S1
  GW -- "dem\xE1s rutas" --> M
  DB1 -. "DMS \xB7 CDC continuo" .-> DB2
${b}`,refs:[p.strangler,p.apigw,p.fargate,p.dms]},2:{pattern:"Batch \u2192 flujo orientado a eventos",why:"El procesamiento nocturno por lotes se convierte en un flujo de eventos: cada archivo recibido dispara la conciliaci\xF3n, en paralelo y con reprocesamiento. En un mainframe, eval\xFAe antes entre replatform automatizado y reescritura por dominio.",arch:`flowchart TB
  MF["Mainframe COBOL/JCL<br/>exporta archivos"]:::l --> S3A[("S3 \xB7 \xE1rea de entrada")]:::n
  S3A -- "evento de objeto creado" --> EB["EventBridge"]:::k
  EB --> SF["Step Functions<br/>orquesta la conciliaci\xF3n"]:::k
  SF --> L1["Lambda \xB7 validar y normalizar"]:::n
  SF --> L2["Lambda \xB7 conciliar"]:::n
  L2 --> K["Tema Kafka (MSK)<br/>eventos de divergencia"]:::n
  L2 --> S3B[("S3 \xB7 resultados")]:::n
  K --> C["Consumidores<br/>contabilidad y alertas"]:::e
${b}`,refs:[p.m2,p.sfn,p.eb,p.msk]},3:{pattern:"Replatform (ajuste m\xEDnimo, ganancia operativa)",why:"La aplicaci\xF3n Java sigue igual, pero pasa a ejecutarse en una plataforma gestionada: la base de datos pasa a RDS y el front se entrega por CDN. Menos operaci\xF3n, m\xE1s escala, sin tocar las reglas de negocio.",arch:`flowchart TB
  U["Usuarios"]:::e --> CF["CloudFront<br/>HTTPS y cach\xE9"]:::k
  CF --> ALB["Application Load Balancer"]:::n
  subgraph VPC["VPC \xB7 subredes privadas"]
    ALB --> EB["Elastic Beanstalk<br/>Java (Auto Scaling)"]:::n
    EB --> RDS[("RDS Multi-AZ")]:::n
  end
  EB --> CW["CloudWatch<br/>logs y alarmas"]:::e
${b}`,refs:[p.beanstalk,p.cf,p.ec2]},4:{pattern:"Serverless + cola con DLQ",why:"Los scripts programados en un servidor pasan a ser funciones que se ejecutan bajo demanda. La cola absorbe picos y a\xEDsla fallas; los mensajes que fallan repetidamente van a una DLQ para su an\xE1lisis.",arch:`flowchart TB
  SCH["EventBridge Scheduler<br/>sustituye al cron"]:::k --> L1["Lambda \xB7 preparar env\xEDos"]:::n
  API["Sistemas de origen"]:::e --> L1
  L1 --> Q["SQS<br/>cola de env\xEDo"]:::k
  Q --> L2["Lambda \xB7 enviar"]:::n
  L2 --> SES["SES \xB7 correo"]:::n
  L2 --> SNS["SNS \xB7 SMS y push"]:::n
  Q -. "fallas repetidas" .-> DLQ["SQS \xB7 DLQ"]:::l
${b}`,refs:[p.lambda,p.sqs,p.eb]},5:{pattern:"Retire (desactivar con seguridad)",why:"No todo sistema debe migrarse. Antes de apagar: confirmar que no hay consumidores, redirigir el tr\xE1fico, archivar lo que exige la retenci\xF3n y monitorear tras el apagado.",arch:`flowchart LR
  U["Usuarios"]:::e --> DNS["DNS"]:::k
  DNS -- "antes" --> OLD["Intranet antigua<br/>ASP cl\xE1sico"]:::l
  DNS == "despu\xE9s" ==> NEW["Nueva intranet"]:::n
  OLD -. "datos exigidos por retenci\xF3n" .-> S3[("S3 \xB7 archivo")]:::n
  OLD --> OFF["Servidor apagado<br/>tras un per\xEDodo de observaci\xF3n"]:::l
${b}`,refs:[p.strategies,p.s3]},6:{pattern:"Rehost (lift-and-shift) y luego optimizar",why:"Cuando el plazo es corto o el producto tiene restricciones de licencia, el primer paso es mover tal como est\xE1. La ganancia viene despu\xE9s: Auto Scaling, copias de seguridad gestionadas y, una vez estabilizado, refactorizaci\xF3n por partes.",arch:`flowchart TB
  U["Usuarios"]:::e --> ALB["Application Load Balancer"]:::k
  subgraph AZ1["Zona de disponibilidad A"]
    E1["EC2 \xB7 Motor de Reglas"]:::n
  end
  subgraph AZ2["Zona de disponibilidad B"]
    E2["EC2 \xB7 Motor de Reglas"]:::n
  end
  ALB --> E1
  ALB --> E2
  E1 --> DB[("RDS for Oracle<br/>Multi-AZ")]:::n
  E2 --> DB
${b}`,refs:[p.strategies,p.ec2]},7:{pattern:"Retire con archivado consultable",why:"Los datos hist\xF3ricos deben existir por obligaci\xF3n regulatoria, pero el sistema no. Se exportan a un almacenamiento barato y fr\xEDo y se mantiene una forma de consulta puntual.",arch:`flowchart LR
  DB2[("DB2 heredado")]:::l -- "exportaci\xF3n" --> S3[("S3 \xB7 formato columnar")]:::n
  S3 -- "ciclo de vida" --> GL[("S3 Glacier")]:::n
  A["Auditor"]:::e --> ATH["Athena<br/>consulta SQL bajo demanda"]:::k
  ATH --> S3
${b}`,refs:[p.s3,p.athena]}};function ne(a){return a==="en"?re:a==="es"?oe:te}var se=a=>({n:a}),T=(a,r)=>[a,"BRL","symbol","1.2-2",r],le=a=>({pattern:a}),ce=(a,r)=>r.id,me=(a,r)=>r.url;function de(a,r){if(a&1&&(n(0,"span",17),i(1),t()),a&2){let o=r.$implicit;e(),c(o)}}function pe(a,r){a&1&&i(0," \u2014 ")}function ue(a,r){if(a&1&&(n(0,"div",24)(1,"span",27),i(2),v(3,"date"),t(),i(4),t()),a&2){let o=r.$implicit,l=g(2);e(2),c(Q(3,2,o.at,"short",void 0,l.i.locale())),e(2),E(" \xB7 ",l.evt(o),"")}}function he(a,r){if(a&1&&(n(0,"span",25),i(1),t()),a&2){let o=g(2);e(),c(o.i.t("det.noEvents"))}}function ge(a,r){if(a&1&&(n(0,"a",31),i(1),t()),a&2){let o=r.$implicit;u("href",o.url,R),e(),E("",o.label," \u2197")}}function Se(a,r){if(a&1&&(n(0,"div",26)(1,"div",14)(2,"span"),i(3),t()(),n(4,"p",28),i(5),t(),h(6,"hub-diagram",29),n(7,"div",30)(8,"b"),i(9),t(),w(10,ge,2,2,"a",31,me),t()()),a&2){let o=r,l=g(2);e(3),c(l.i.t("det.archTarget",_(4,le,o.pattern))),e(2),c(o.why),e(),u("code",o.arch),e(3),c(l.i.t("det.refs")),e(),y(o.refs)}}function fe(a,r){if(a&1){let o=P();n(0,"div",0)(1,"a",1),h(2,"hub-icon",2),i(3),t(),n(4,"div",3)(5,"div")(6,"div",4),i(7),t(),n(8,"h1",5),i(9),t(),n(10,"p"),i(11),t()(),n(12,"div",6),h(13,"hub-risk",7)(14,"hub-hint",8)(15,"hub-phase",9)(16,"hub-hint",10),t()(),h(17,"hub-ai-insight",11),n(18,"div",12)(19,"div",13)(20,"div",14),i(21),t(),n(22,"dl",15)(23,"dt"),i(24),h(25,"hub-hint",16),t(),n(26,"dd"),i(27),t(),n(28,"dt"),i(29),t(),n(30,"dd"),i(31),t(),n(32,"dt"),i(33),t(),n(34,"dd"),w(35,de,2,1,"span",17,I,!1,pe,1,0),t()(),h(38,"hr",18),n(39,"div",14),i(40),t(),h(41,"hub-progress",19),n(42,"div",20)(43,"button",21),F("click",function(){B(o);let s=g();return D(s.step(-10))}),i(44,"\u221210%"),t(),n(45,"button",22),F("click",function(){B(o);let s=g();return D(s.step(10))}),i(46,"+10%"),t()()(),n(47,"div",13)(48,"div",14),i(49),t(),n(50,"dl",15)(51,"dt"),i(52),t(),n(53,"dd"),i(54),v(55,"currency"),t(),n(56,"dt"),i(57),t(),n(58,"dd"),i(59),v(60,"currency"),t(),n(61,"dt"),i(62),t(),n(63,"dd",23),i(64),v(65,"currency"),t()(),h(66,"hr",18),n(67,"div",14),i(68),t(),w(69,ue,5,7,"div",24,ce,!1,he,2,1,"span",25),t()(),k(72,Se,12,6,"div",26),t()}if(a&2){let o,l=r,s=g();e(2),u("size",16),e(),E(" ",s.i.t("common.back"),""),e(4),c(s.sys(l,"owner")),e(2),c(s.sys(l,"name")),e(2),c(s.sys(l,"stack")),e(2),u("risk",l.risk),e(2),u("phase",l.phase),e(2),u("systemId",l.id)("title",s.i.t("det.insight")),e(4),c(s.i.t("det.plan")),e(3),c(s.i.t("det.strategy")),e(),u("term",s.strategyTerm(l.strategy)),e(2),c(s.i.t("strategy."+l.strategy)),e(2),c(s.i.t("det.notes")),e(2),c(s.sys(l,"notes")),e(2),c(s.i.t("det.awsTarget")),e(2),y(l.awsTarget),e(5),c(s.i.t("det.progress",_(47,se,l.progress))),e(),u("value",l.progress),e(8),c(s.i.t("det.cost")),e(3),c(s.i.t("det.onPrem")),e(2),c(x(55,29,C(49,T,l.costOnPrem,s.i.locale()))),e(3),c(s.i.t("det.cloud")),e(2),c(x(60,35,C(52,T,l.costCloud,s.i.locale()))),e(3),c(s.i.t("det.savings")),e(2),c(x(65,41,C(55,T,l.costOnPrem-l.costCloud,s.i.locale()))),e(4),c(s.i.t("det.history")),e(),y(s.evs()),e(3),z((o=s.arch())?72:-1,o)}}function be(a,r){if(a&1&&(n(0,"div",0)(1,"div",32),i(2),t()()),a&2){let o=g();e(2),c(o.i.t("det.notFound"))}}var ie=class a{strategyTerm=r=>r.toLowerCase();s=A($);id$=X(A(G).paramMap.pipe(M(r=>Number(r.get("id")))),{initialValue:0});i=A(H);arch=L(()=>ne(this.i.lang())[this.id$()]);sys=(r,o)=>U(this.i,r,o);evt=r=>Z(this.i,this.s.systems(),r);x=L(()=>this.s.get(this.id$()));evs=L(()=>this.s.events().filter(r=>r.systemId===this.id$()));step(r){let o=this.x();o&&this.s.setProgress(this.id$(),Math.max(0,Math.min(100,o.progress+r)))}static \u0275fac=function(o){return new(o||a)};static \u0275cmp=W({type:a,selectors:[["hub-system-detail"]],decls:2,vars:1,consts:[[1,"page"],["routerLink","/sistemas",1,"btn","btn-ghost","btn-sm",2,"margin-bottom","16px"],["name","back",3,"size"],[1,"page-head"],[1,"eyebrow"],[1,"display"],[1,"row"],[3,"risk"],["term","risk"],[3,"phase"],["term","phase"],["kind","system",2,"display","block","margin-bottom","20px",3,"systemId","title"],[1,"grid","two",2,"grid-template-columns","1fr 1fr"],[1,"card"],[1,"card-title"],[1,"kv"],[3,"term"],[1,"chip","plain","c-info",2,"margin","0 6px 6px 0"],[1,"divider"],[3,"value"],[1,"row",2,"margin-top","14px"],[1,"btn","btn-ghost","btn-sm",3,"click"],[1,"btn","btn-primary","btn-sm",3,"click"],[2,"color","var(--ok)"],[1,"small",2,"margin-bottom","8px"],[1,"muted","small"],[1,"card",2,"margin-top","20px"],[1,"mono","muted"],[1,"muted",2,"margin-bottom","12px"],[3,"code"],[1,"refs"],["target","_blank","rel","noopener noreferrer",3,"href"],[1,"callout","warn"]],template:function(o,l){if(o&1&&k(0,fe,73,58,"div",0)(1,be,3,1,"div",0),o&2){let s;z((s=l.x())?0:1,s)}},dependencies:[K,ae,q,N,O,j,Y,J,V,ee],styles:[".refs[_ngcontent-%COMP%]{margin-top:14px;padding-top:12px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px;align-items:center}.refs[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{font:800 11px var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);margin-right:4px}.refs[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{background:var(--primary-bg);color:var(--primary-dark);padding:5px 12px;border-radius:999px;font-size:12px;font-weight:600}@media(max-width:900px){.two[_ngcontent-%COMP%]{grid-template-columns:1fr!important}}"]})};export{ie as SystemDetailComponent};
