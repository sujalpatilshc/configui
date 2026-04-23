import type { TenantState, UIDbAction } from '../types/tenant';

function buildActions(actions: UIDbAction[]) {
  return actions
    .filter(a => a.connectionString || a.sqlScriptPaths)
    .map(a => ({
      Type: a.type,
      ConnectionString: a.connectionString,
      SqlScriptPath: a.sqlScriptPaths
        .split('\n')
        .map(p => p.trim())
        .filter(Boolean),
    }));
}

export function buildTenantJson(state: TenantState): object {
  const {
    tenantName, tenantId, userName, customParams, showCustomParams,
    dbGroups, sourceEntries, pipelineConfig,
    showPreActions, preActions, showPostActions, postActions,
  } = state;

  // Parameters
  const parameters: Record<string, string> = {
    tenant_id: tenantId,
    user_name: userName,
  };
  if (showCustomParams) {
    for (const p of customParams) {
      if (p.key) parameters[p.key] = p.value;
    }
  }

  // DbConnectionConfigs
  const dbConnectionConfigs: Record<string, unknown> = {};
  for (const group of dbGroups) {
    if (!group.name) continue;
    const groupObj: Record<string, string> = {};
    if (group.connectionString) groupObj.ConnectionString = group.connectionString;
    if (group.showRptConnection && group.rptConnectionString) {
      groupObj.RPTConnectionString = group.rptConnectionString;
    }
    if (Object.keys(groupObj).length > 0) {
      dbConnectionConfigs[group.name] = groupObj;
    }
  }

  // SourceData
  const sourceData: Record<string, unknown> = {};
  for (const entry of sourceEntries) {
    if (!entry.enabled) continue;
    const cols = entry.columns.split('\n').map(c => c.trim()).filter(Boolean);
    sourceData[entry.key] = { Path: entry.path, Columns: cols };
  }

  // PipelineConfig
  const pc = pipelineConfig;
  const pipelineConfigObj: Record<string, unknown> = {};

  if (pc.showMigrationEndPipeline && pc.migrationEndPipeline) {
    pipelineConfigObj.MigrationEndPipeline = pc.migrationEndPipeline;
  }

  if (pc.showMasterToMigrate) {
    const master: Record<string, string> = {};
    if (pc.masterCollection) master.Collection = pc.masterCollection;
    if (pc.masterGuardRailsMaster) master.GuardRailsMaster = pc.masterGuardRailsMaster;
    if (pc.masterWorkFlowMaster) master.WorkFlowMaster = pc.masterWorkFlowMaster;
    if (pc.masterQhpMaster) master.QhpMaster = pc.masterQhpMaster;
    if (Object.keys(master).length > 0) pipelineConfigObj.MasterToMigrate = master;
  }

  if (pc.showEntitiesToMigrate) {
    const entities: Record<string, unknown> = {};
    if (pc.entBlueprint) entities.Blueprint = pc.entBlueprint;
    if (pc.entPlan) entities.Plan = pc.entPlan;
    if (pc.entPackage) entities.Package = pc.entPackage;
    if (pc.entSbc) entities.SbcToMigrate = pc.entSbc;
    if (pc.entWorkFlow) entities.WorkFlow = pc.entWorkFlow;

    if (pc.showPlansToMigrate) {
      const plans: Record<string, string> = {};
      if (pc.plansMedical) plans.MedicalPlan = pc.plansMedical;
      if (pc.plansRx) plans.RxPlan = pc.plansRx;
      if (pc.plansDental) plans.DentalPlan = pc.plansDental;
      if (pc.plansVision) plans.VisionPlan = pc.plansVision;
      if (Object.keys(plans).length > 0) entities.PlansToMigrate = plans;
    }

    if (pc.showGuardRailsToMigrate) {
      const guards: Record<string, string> = {};
      if (pc.guardMedical) guards.MedicalPlanGuardRails = pc.guardMedical;
      if (pc.guardRx) guards.RxPlanGuardRails = pc.guardRx;
      if (pc.guardDental) guards.DentalPlanGuardRails = pc.guardDental;
      if (pc.guardVision) guards.VisionPlanGuardRails = pc.guardVision;
      if (Object.keys(guards).length > 0) entities.GuardRailsToMigrate = guards;
    }

    if (pc.showPackageEntities) {
      const pkgEntities: Record<string, string> = {};
      if (pc.packageQhp) pkgEntities.QHP = pc.packageQhp;
      if (Object.keys(pkgEntities).length > 0) entities.PackageEntitiesToMigrate = pkgEntities;
    }

    if (Object.keys(entities).length > 0) pipelineConfigObj.EntitiesToMigrate = entities;
  }

  if (pc.showQueueToMigrate && pc.queueToMigrate) {
    pipelineConfigObj.QueueToMigrate = pc.queueToMigrate;
  }

  const result: Record<string, unknown> = {
    Name: tenantName,
    Parameters: parameters,
    DbConnectionConfigs: dbConnectionConfigs,
    SourceData: sourceData,
    PipelineConfig: pipelineConfigObj,
  };

  if (showPreActions && preActions.length > 0) {
    result.PreMigrationDBActions = buildActions(preActions);
  }
  if (showPostActions && postActions.length > 0) {
    result.PostMigrationDBActions = buildActions(postActions);
  }

  return result;
}
