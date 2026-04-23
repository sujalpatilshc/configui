import { SectionCard } from '../../ui/SectionCard';
import { FormField } from '../../ui/FormField';
import { inputClass, optionalBtnClass, removeBtnClass } from '../../../utils/styles';
import type { TenantState, UIDbGroup } from '../../../types/tenant';
import { createDefaultDbGroup } from '../../../utils/tenantDefaults';

interface Props {
  state: TenantState;
  onChange: (patch: Partial<TenantState>) => void;
}

function GroupCard({
  group,
  canRemove,
  onUpdate,
  onRemove,
}: {
  group: UIDbGroup;
  canRemove: boolean;
  onUpdate: (patch: Partial<UIDbGroup>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
            {group.name || 'Unnamed Group'}
          </span>
        </div>
        {canRemove && (
          <button onClick={onRemove} className={removeBtnClass}>
            Remove Group
          </button>
        )}
      </div>
      <div className="flex flex-col gap-3">
        {canRemove && (
          <FormField label="Group Name" required>
            <input
              type="text"
              value={group.name}
              onChange={e => onUpdate({ name: e.target.value })}
              placeholder="e.g. MsSql"
              className={inputClass}
            />
          </FormField>
        )}

        <FormField label="Connection String" required>
          <input
            type="text"
            value={group.connectionString}
            onChange={e => onUpdate({ connectionString: e.target.value })}
            placeholder="Data Source=...;Initial Catalog=...;User ID=...;Password=..."
            className={inputClass}
          />
        </FormField>

        {!group.showRptConnection ? (
          <button
            onClick={() => onUpdate({ showRptConnection: true })}
            className={optionalBtnClass}
          >
            + RPTConnectionString
          </button>
        ) : (
          <div className="flex items-end gap-2">
            <FormField label="RPT Connection String" hint="Reporting / read replica" className="flex-1">
              <input
                type="text"
                value={group.rptConnectionString}
                onChange={e => onUpdate({ rptConnectionString: e.target.value })}
                placeholder="Data Source=...;Initial Catalog=RPT...;..."
                className={inputClass}
              />
            </FormField>
            <button
              onClick={() => onUpdate({ showRptConnection: false, rptConnectionString: '' })}
              className={`${removeBtnClass} pb-2`}
            >
              Remove
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function DbConnectionsSection({ state, onChange }: Props) {
  function updateGroup(id: string, patch: Partial<UIDbGroup>) {
    onChange({
      dbGroups: state.dbGroups.map(g => (g.id === id ? { ...g, ...patch } : g)),
    });
  }

  function removeGroup(id: string) {
    onChange({ dbGroups: state.dbGroups.filter(g => g.id !== id) });
  }

  function addGroup() {
    onChange({ dbGroups: [...state.dbGroups, createDefaultDbGroup()] });
  }

  const fixedGroupIds = state.dbGroups.slice(0, 2).map(g => g.id);

  return (
    <SectionCard
      number={3}
      title="DB Connection Configs"
      description="Named connection string groups — referenced in mapping files as $.<Group>.<Key>"
    >
      <div className="flex flex-col gap-3">
        {state.dbGroups.map(group => (
          <GroupCard
            key={group.id}
            group={group}
            canRemove={!fixedGroupIds.includes(group.id)}
            onUpdate={patch => updateGroup(group.id, patch)}
            onRemove={() => removeGroup(group.id)}
          />
        ))}

        <button
          onClick={addGroup}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-dashed border-gray-300 hover:border-gray-500 text-gray-400 hover:text-gray-700 text-sm transition-all hover:bg-gray-50"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add DB Group
        </button>
      </div>
    </SectionCard>
  );
}
