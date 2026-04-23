import type {
  UIDbAction,
  UIDbGroup,
  UISourceDataEntry,
  UITenantParam,
  UITenantPipelineConfig,
  TenantState,
} from '../types/tenant';
import { generateId } from './helpers';

export function createDefaultDbGroup(name = '', showRpt = false): UIDbGroup {
  return {
    id: generateId(),
    name,
    connectionString: '',
    rptConnectionString: '',
    showRptConnection: showRpt,
  };
}

export function createDefaultSourceEntry(key: string): UISourceDataEntry {
  return {
    id: generateId(),
    key,
    enabled: false,
    path: '',
    columns: '',
  };
}

export function createDefaultDbAction(): UIDbAction {
  return {
    id: generateId(),
    type: 'PG-SQL',
    connectionString: '$.PostgreSql.ConnectionString',
    sqlScriptPaths: '',
  };
}

export function createDefaultParam(): UITenantParam {
  return { id: generateId(), key: '', value: '' };
}

const defaultPipelineConfig: UITenantPipelineConfig = {
  showMigrationEndPipeline: false,
  migrationEndPipeline: '',
  showMasterToMigrate: false,
  masterCollection: '',
  masterGuardRailsMaster: '',
  masterWorkFlowMaster: '',
  masterQhpMaster: '',
  showEntitiesToMigrate: false,
  entBlueprint: '',
  entPlan: '',
  entPackage: '',
  entSbc: '',
  entWorkFlow: '',
  showPlansToMigrate: false,
  plansMedical: '',
  plansRx: '',
  plansDental: '',
  plansVision: '',
  showGuardRailsToMigrate: false,
  guardMedical: '',
  guardRx: '',
  guardDental: '',
  guardVision: '',
  showPackageEntities: false,
  packageQhp: '',
  showQueueToMigrate: false,
  queueToMigrate: '',
};

export const defaultTenantState: TenantState = {
  tenantName: '',
  tenantId: '',
  userName: '',
  customParams: [],
  showCustomParams: false,
  dbGroups: [
    createDefaultDbGroup('MsSql', true),
    createDefaultDbGroup('PostgreSql', false),
  ],
  sourceEntries: [
    createDefaultSourceEntry('BluePrints'),
    createDefaultSourceEntry('Plans'),
    createDefaultSourceEntry('Packages'),
    createDefaultSourceEntry('Acounts'),
  ],
  pipelineConfig: { ...defaultPipelineConfig },
  showPreActions: false,
  preActions: [],
  showPostActions: false,
  postActions: [],
};
