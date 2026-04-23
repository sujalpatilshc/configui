export interface UITenantParam {
  id: string;
  key: string;
  value: string;
}

export interface UIDbGroup {
  id: string;
  name: string;
  connectionString: string;
  rptConnectionString: string;
  showRptConnection: boolean;
}

export interface UISourceDataEntry {
  id: string;
  key: string;
  enabled: boolean;
  path: string;
  columns: string;
}

export interface UIDbAction {
  id: string;
  type: 'PG-SQL' | 'MS-SQL';
  connectionString: string;
  sqlScriptPaths: string;
}

export interface UITenantPipelineConfig {
  showMigrationEndPipeline: boolean;
  migrationEndPipeline: string;

  showMasterToMigrate: boolean;
  masterCollection: string;
  masterGuardRailsMaster: string;
  masterWorkFlowMaster: string;
  masterQhpMaster: string;

  showEntitiesToMigrate: boolean;
  entBlueprint: string;
  entPlan: string;
  entPackage: string;
  entSbc: string;
  entWorkFlow: string;

  showPlansToMigrate: boolean;
  plansMedical: string;
  plansRx: string;
  plansDental: string;
  plansVision: string;

  showGuardRailsToMigrate: boolean;
  guardMedical: string;
  guardRx: string;
  guardDental: string;
  guardVision: string;

  showPackageEntities: boolean;
  packageQhp: string;

  showQueueToMigrate: boolean;
  queueToMigrate: string;
}

export interface TenantState {
  tenantName: string;
  tenantId: string;
  userName: string;
  customParams: UITenantParam[];
  showCustomParams: boolean;
  dbGroups: UIDbGroup[];
  sourceEntries: UISourceDataEntry[];
  pipelineConfig: UITenantPipelineConfig;
  showPreActions: boolean;
  preActions: UIDbAction[];
  showPostActions: boolean;
  postActions: UIDbAction[];
}
