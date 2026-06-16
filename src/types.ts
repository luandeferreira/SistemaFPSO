export interface Asset {
  id: string;
  sapId: string;
  name: string;
  manufacturer: string;
  similarity: number;
  criticality: 'Crítica' | 'Alta' | 'Média' | 'Normal';
  specs: {
    material: string;
    maxPressure: string;
    temperature: string;
    efficiency: string;
  };
  compliance: string[];
}

export interface CatalogFile {
  id: string;
  name: string;
  uploadDate: string;
  status: 'Processando' | 'Concluído' | 'Falha';
}

export interface EtlLog {
  id: string;
  source: string;
  subSource: string;
  startTime: string;
  duration: string;
  status: 'Sucesso' | 'Aguardando IA' | 'Falha';
}

export interface GovernanceItem {
  id: string;
  batchId: string;
  source: string;
  ingestDate: string;
  confidence: number;
  rawJson: Record<string, any>;
  suggestedItem: {
    name: string;
    category: string;
    unitPrice: string;
    manufacturer: string;
    location: string;
    fiscalCategory: string;
    aiJustification: string;
  };
}

export interface AuditTrail {
  id: string;
  user: string;
  avatarInitials: string;
  timestamp: string;
  action: string;
  field: string;
  previousValue: string;
}
