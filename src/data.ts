import { Asset, CatalogFile, EtlLog, GovernanceItem, AuditTrail } from './types';

export const INITIAL_ASSETS: Asset[] = [
  {
    id: '1',
    sapId: 'TX-V700-SP01',
    name: 'Turbina Gás-Vortex 700',
    manufacturer: 'Vortex Industries',
    similarity: 98,
    criticality: 'Crítica',
    specs: {
      material: 'Liga de Titânio-Cromo',
      maxPressure: '450 bar',
      temperature: '-40°C a +1200°C',
      efficiency: '94.2% Nominal',
    },
    compliance: [
      'Certificação ISO 9001:2015',
      'Standard ANSI/API 617',
    ],
  },
  {
    id: '2',
    sapId: 'PP-M400-X12',
    name: 'Bomba Centrífuga Alta Vazão 400',
    manufacturer: 'FlowStream Corp',
    similarity: 86,
    criticality: 'Alta',
    specs: {
      material: 'Aço Inoxidável Super Duplex',
      maxPressure: '120 bar',
      temperature: '-20°C a +350°C',
      efficiency: '88.5% Nominal',
    },
    compliance: [
      'Certificação ISO 14001:2015',
      'Standard API 610',
    ],
  },
  {
    id: '3',
    sapId: 'VL-P920-A03',
    name: 'Válvula de Controle de Pressão Pneumática',
    manufacturer: 'ValvTech Solutions',
    similarity: 78,
    criticality: 'Média',
    specs: {
      material: 'Bronze de Silício revestido',
      maxPressure: '80 bar',
      temperature: '-10°C a +220°C',
      efficiency: '99.1% Posicional',
    },
    compliance: [
      'Certificação PED 2014/68/EU',
      'SIL 3 Safety Certified',
    ],
  }
];

export const INITIAL_CATALOGS: CatalogFile[] = [
  {
    id: 'c1',
    name: 'Catalogo_Motores_2024.pdf',
    uploadDate: '24 Out 2023',
    status: 'Processando',
  },
  {
    id: 'c2',
    name: 'Certificacao_ISO_9001.pdf',
    uploadDate: '22 Out 2023',
    status: 'Concluído',
  },
  {
    id: 'c3',
    name: 'Lista_Precos_V3.xlsx',
    uploadDate: '20 Out 2023',
    status: 'Concluído',
  },
];

export const INITIAL_ETL_LOGS: EtlLog[] = [
  {
    id: 'log1',
    source: 'SAP S/4HANA - Financeiro',
    subSource: 'API Endpoint v2',
    startTime: 'Hoje, 14:15:22',
    duration: '1m 42s',
    status: 'Sucesso',
  },
  {
    id: 'log2',
    source: 'Planilha Almoxarifado',
    subSource: 'Sharepoint CSV',
    startTime: 'Hoje, 14:02:10',
    duration: '45s',
    status: 'Aguardando IA',
  },
  {
    id: 'log3',
    source: 'DB Compras - On Premise',
    subSource: 'PostgreSQL 14',
    startTime: 'Hoje, 13:50:00',
    duration: '5m 12s',
    status: 'Sucesso',
  },
  {
    id: 'log4',
    source: 'Anexos Outlook (Faturas)',
    subSource: 'Microsoft Graph',
    startTime: 'Ontem, 23:45:10',
    duration: '12m 30s',
    status: 'Sucesso',
  },
];

export const INITIAL_GOVERNANCE: GovernanceItem[] = [
  {
    id: '1',
    batchId: '#L-883921',
    source: 'SAP S/4HANA',
    ingestDate: 'Hoje, 14:22',
    confidence: 98,
    rawJson: {
      "ID_GLOBAL": 883921,
      "DESC_ITEM": "TRB-GAS-700-V1-GEN_X",
      "VAL_EST": 1400.00,
      "CURR_C": "BRL",
      "MFR_CODE": "VORTEX-IND",
      "CAT_SYS": "GEN_MECH_ROT",
      "LOC_STK": "WH_SOUTH_SP",
      "TS_RAW": "2023-11-20T14:22:01.000Z",
      "FLAG_CRIT": 1
    },
    suggestedItem: {
      name: 'Turbina a Gás Vortex 700',
      category: 'Gerador Rotativo - Versão Industrial Gen X',
      unitPrice: 'R$ 1.400,00',
      manufacturer: 'Vortex Industries',
      location: 'Centro de Distribuição Sul (SP)',
      fiscalCategory: 'Equipamento Rotativo',
      aiJustification: 'A sigla TRB-GAS foi mapeada para o domínio semântico "Turbina a Gás" com base na taxonomia MRO Enterprise. O valor monetário foi formatado conforme as regras regionais (BRL).'
    }
  },
  {
    id: '2',
    batchId: '#L-883925',
    source: 'ERP Protheus',
    ingestDate: 'Ontem, 09:15',
    confidence: 85,
    rawJson: {
      "ID_GLOBAL": 883925,
      "DESC_ITEM": "VLV-REG-PRS-PNEUM_80",
      "VAL_EST": 280.00,
      "CURR_C": "USD",
      "MFR_CODE": "VALVTECH-SOL",
      "CAT_SYS": "VALVES_CTRL",
      "LOC_STK": "WH_EAST_RJ",
      "TS_RAW": "2023-11-19T09:15:44.000Z",
      "FLAG_CRIT": 0
    },
    suggestedItem: {
      name: 'Válvula de Controle de Pressão Pneumática 80 USD',
      category: 'Controle de Fluxo e Pressão',
      unitPrice: 'R$ 1.540,00',
      manufacturer: 'ValvTech Solutions',
      location: 'Centro de Distribuição Leste (RJ)',
      fiscalCategory: 'Válvula Industrial de Segurança',
      aiJustification: 'Mapeamento automatizado para o domínio "Válvulas de Controle". O valor expresso em USD foi convertido para BRL utilizando a cotação armazenada para a data de ingestão.'
    }
  },
  {
    id: '3',
    batchId: '#L-883930',
    source: 'Excel (Logística)',
    ingestDate: '24 Out 2023',
    confidence: 72,
    rawJson: {
      "ID_GLOBAL": 883930,
      "DESC_ITEM": "BMB-CENT-AV400-S_DUPX",
      "VAL_EST": 5200.00,
      "CURR_C": "BRL",
      "MFR_CODE": "FLOWSTREAM_CRP",
      "CAT_SYS": "PUMPS_ROT",
      "LOC_STK": "WH_HQ_CAMPINAS",
      "TS_RAW": "2023-10-24T11:04:12.000Z",
      "FLAG_CRIT": 1
    },
    suggestedItem: {
      name: 'Bomba Centrífuga de Alta Vazão 400 Super',
      category: 'Bomba e Elemento de Propulsão Hidráulica',
      unitPrice: 'R$ 5.200,00',
      manufacturer: 'FlowStream Corp',
      location: 'Depósito Campinas (SP)',
      fiscalCategory: 'Bomba Hidráulica de Pressão',
      aiJustification: 'A classificação MRO associou o termo "BMB-CENT-AV400" com a categoria corporativa "Bomba Centrífuga". Sugere-se aprovação manual devido ao teor crítico e a alta variação nomenclatural.'
    }
  }
];

export const INITIAL_AUDIT_TRAIL: AuditTrail[] = [
  {
    id: 'a1',
    user: 'Rodrigo Maia',
    avatarInitials: 'RM',
    timestamp: '20/11/2023 15:40',
    action: 'Alteração de Campo',
    field: 'MFR_CODE',
    previousValue: 'VORTEX-IND_77',
  },
  {
    id: 'a2',
    user: 'DataGuard Engine',
    avatarInitials: 'AI',
    timestamp: '20/11/2023 14:22',
    action: 'Sugestão de IA',
    field: 'DESC_ITEM',
    previousValue: 'TRB-GAS-700-V1',
  },
  {
    id: 'a3',
    user: 'Ana Silva',
    avatarInitials: 'AS',
    timestamp: '19/11/2023 09:12',
    action: 'Importação Automática',
    field: 'VAL_EST',
    previousValue: 'NULL',
  },
];
