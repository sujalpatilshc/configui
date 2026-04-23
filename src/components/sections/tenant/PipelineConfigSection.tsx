import type { ReactNode } from 'react';
import { SectionCard } from '../../ui/SectionCard';
import { FormField } from '../../ui/FormField';
import { inputClass, optionalBtnClass, removeBtnClass } from '../../../utils/styles';
import type { TenantState, UITenantPipelineConfig } from '../../../types/tenant';

interface Props {
  state: TenantState;
  onChange: (patch: Partial<TenantState>) => void;
}

function PathInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <FormField label={label}>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder ?? `Config\\PipelinesFiles\\${label}`}
        className={inputClass}
      />
    </FormField>
  );
}

function SubGroup({
  title,
  children,
  onRemove,
}: {
  title: string;
  children: ReactNode;
  onRemove: () => void;
}) {
  return (
    <div className="border border-gray-100 rounded-lg p-3 bg-white flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{title}</span>
        <button onClick={onRemove} className={removeBtnClass}>
          Remove
        </button>
      </div>
      {children}
    </div>
  );
}

export function PipelineConfigSection({ state, onChange }: Props) {
  const pc = state.pipelineConfig;

  function updatePc(patch: Partial<UITenantPipelineConfig>) {
    onChange({ pipelineConfig: { ...pc, ...patch } });
  }

  return (
    <SectionCard
      number={5}
      title="Pipeline Config"
      description="Hierarchy of pipeline files to execute — omitted nodes are skipped. Values are paths without the .json extension."
    >
      <div className="flex flex-col gap-3">

        {/* MigrationEndPipeline */}
        {!pc.showMigrationEndPipeline ? (
          <button onClick={() => updatePc({ showMigrationEndPipeline: true })} className={optionalBtnClass}>
            + MigrationEndPipeline
          </button>
        ) : (
          <div className="flex items-end gap-2">
            <FormField
              label="Migration End Pipeline"
              hint="Single pipeline that runs once after everything else"
              className="flex-1"
            >
              <input
                type="text"
                value={pc.migrationEndPipeline}
                onChange={e => updatePc({ migrationEndPipeline: e.target.value })}
                placeholder="Config\\PipelinesFiles\\End_of_migration_pipeline"
                className={inputClass}
              />
            </FormField>
            <button
              onClick={() => updatePc({ showMigrationEndPipeline: false, migrationEndPipeline: '' })}
              className={`${removeBtnClass} pb-2`}
            >
              Remove
            </button>
          </div>
        )}

        {/* MasterToMigrate */}
        {!pc.showMasterToMigrate ? (
          <button onClick={() => updatePc({ showMasterToMigrate: true })} className={optionalBtnClass}>
            + MasterToMigrate
          </button>
        ) : (
          <SubGroup title="MasterToMigrate" onRemove={() => updatePc({ showMasterToMigrate: false, masterCollection: '', masterGuardRailsMaster: '', masterWorkFlowMaster: '', masterQhpMaster: '' })}>
            <div className="grid grid-cols-2 gap-3">
              <PathInput label="Collection" value={pc.masterCollection} onChange={v => updatePc({ masterCollection: v })} placeholder="Config\\PipelinesFiles\\MLMappingDetails" />
              <PathInput label="GuardRailsMaster" value={pc.masterGuardRailsMaster} onChange={v => updatePc({ masterGuardRailsMaster: v })} placeholder="Config\\PipelinesFiles\\Guardrail_Master_MappingDetails" />
              <PathInput label="WorkFlowMaster" value={pc.masterWorkFlowMaster} onChange={v => updatePc({ masterWorkFlowMaster: v })} placeholder="Config\\PipelinesFiles\\WF_Master_MappingDetails" />
              <PathInput label="QhpMaster" value={pc.masterQhpMaster} onChange={v => updatePc({ masterQhpMaster: v })} placeholder="Config\\PipelinesFiles\\QHPMappingDetails" />
            </div>
          </SubGroup>
        )}

        {/* EntitiesToMigrate */}
        {!pc.showEntitiesToMigrate ? (
          <button onClick={() => updatePc({ showEntitiesToMigrate: true })} className={optionalBtnClass}>
            + EntitiesToMigrate
          </button>
        ) : (
          <SubGroup
            title="EntitiesToMigrate"
            onRemove={() => updatePc({
              showEntitiesToMigrate: false,
              entBlueprint: '', entPlan: '', entPackage: '', entSbc: '', entWorkFlow: '',
              showPlansToMigrate: false, plansMedical: '', plansRx: '', plansDental: '', plansVision: '',
              showGuardRailsToMigrate: false, guardMedical: '', guardRx: '', guardDental: '', guardVision: '',
              showPackageEntities: false, packageQhp: '',
            })}
          >
            <div className="grid grid-cols-2 gap-3">
              <PathInput label="Blueprint" value={pc.entBlueprint} onChange={v => updatePc({ entBlueprint: v })} placeholder="Config\\PipelinesFiles\\BE_Blueprint_MappingDetails" />
              <PathInput label="Plan" value={pc.entPlan} onChange={v => updatePc({ entPlan: v })} placeholder="Config\\PipelinesFiles\\BE_Plan_MappingDetails" />
              <PathInput label="Package" value={pc.entPackage} onChange={v => updatePc({ entPackage: v })} placeholder="Config\\PipelinesFiles\\BE_Package_MappingDetails" />
              <PathInput label="SbcToMigrate" value={pc.entSbc} onChange={v => updatePc({ entSbc: v })} placeholder="Config\\PipelinesFiles\\SBC_MappingDetails" />
              <PathInput label="WorkFlow" value={pc.entWorkFlow} onChange={v => updatePc({ entWorkFlow: v })} placeholder="Config\\PipelinesFiles\\WF_MappingDetails" />
            </div>

            {/* PlansToMigrate */}
            {!pc.showPlansToMigrate ? (
              <button onClick={() => updatePc({ showPlansToMigrate: true })} className={`${optionalBtnClass} self-start`}>
                + PlansToMigrate
              </button>
            ) : (
              <div className="border border-gray-100 rounded-lg p-3 bg-gray-50 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">PlansToMigrate</span>
                  <button onClick={() => updatePc({ showPlansToMigrate: false, plansMedical: '', plansRx: '', plansDental: '', plansVision: '' })} className={removeBtnClass}>Remove</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <PathInput label="MedicalPlan" value={pc.plansMedical} onChange={v => updatePc({ plansMedical: v })} placeholder="Config\\PipelinesFiles\\MedicalPlanMappingDetails" />
                  <PathInput label="RxPlan" value={pc.plansRx} onChange={v => updatePc({ plansRx: v })} placeholder="Config\\PipelinesFiles\\RxPlanMappingDetails" />
                  <PathInput label="DentalPlan" value={pc.plansDental} onChange={v => updatePc({ plansDental: v })} placeholder="Config\\PipelinesFiles\\DentalPlanMappingDetails" />
                  <PathInput label="VisionPlan" value={pc.plansVision} onChange={v => updatePc({ plansVision: v })} placeholder="Config\\PipelinesFiles\\VisionPlanMappingDetails" />
                </div>
              </div>
            )}

            {/* GuardRailsToMigrate */}
            {!pc.showGuardRailsToMigrate ? (
              <button onClick={() => updatePc({ showGuardRailsToMigrate: true })} className={`${optionalBtnClass} self-start`}>
                + GuardRailsToMigrate
              </button>
            ) : (
              <div className="border border-gray-100 rounded-lg p-3 bg-gray-50 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">GuardRailsToMigrate</span>
                  <button onClick={() => updatePc({ showGuardRailsToMigrate: false, guardMedical: '', guardRx: '', guardDental: '', guardVision: '' })} className={removeBtnClass}>Remove</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <PathInput label="MedicalPlanGuardRails" value={pc.guardMedical} onChange={v => updatePc({ guardMedical: v })} placeholder="Config\\PipelinesFiles\\Guardrail_Medical_MappingDetails" />
                  <PathInput label="RxPlanGuardRails" value={pc.guardRx} onChange={v => updatePc({ guardRx: v })} placeholder="Config\\PipelinesFiles\\Guardrail_Rx_MappingDetails" />
                  <PathInput label="DentalPlanGuardRails" value={pc.guardDental} onChange={v => updatePc({ guardDental: v })} placeholder="Config\\PipelinesFiles\\Guardrail_Dental_MappingDetails" />
                  <PathInput label="VisionPlanGuardRails" value={pc.guardVision} onChange={v => updatePc({ guardVision: v })} placeholder="Config\\PipelinesFiles\\Guardrail_Vision_MappingDetails" />
                </div>
              </div>
            )}

            {/* PackageEntitiesToMigrate */}
            {!pc.showPackageEntities ? (
              <button onClick={() => updatePc({ showPackageEntities: true })} className={`${optionalBtnClass} self-start`}>
                + PackageEntitiesToMigrate
              </button>
            ) : (
              <div className="border border-gray-100 rounded-lg p-3 bg-gray-50 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">PackageEntitiesToMigrate</span>
                  <button onClick={() => updatePc({ showPackageEntities: false, packageQhp: '' })} className={removeBtnClass}>Remove</button>
                </div>
                <PathInput label="QHP" value={pc.packageQhp} onChange={v => updatePc({ packageQhp: v })} placeholder="Config\\PipelinesFiles\\Package_QHPMappingDetails" />
              </div>
            )}
          </SubGroup>
        )}

        {/* QueueToMigrate */}
        {!pc.showQueueToMigrate ? (
          <button onClick={() => updatePc({ showQueueToMigrate: true })} className={optionalBtnClass}>
            + QueueToMigrate
          </button>
        ) : (
          <div className="flex items-end gap-2">
            <FormField label="Queue To Migrate" hint="Queue / staging tables pipeline" className="flex-1">
              <input
                type="text"
                value={pc.queueToMigrate}
                onChange={e => updatePc({ queueToMigrate: e.target.value })}
                placeholder="Config\\PipelinesFiles\\QueueMappingDetails"
                className={inputClass}
              />
            </FormField>
            <button
              onClick={() => updatePc({ showQueueToMigrate: false, queueToMigrate: '' })}
              className={`${removeBtnClass} pb-2`}
            >
              Remove
            </button>
          </div>
        )}
      </div>
    </SectionCard>
  );
}
