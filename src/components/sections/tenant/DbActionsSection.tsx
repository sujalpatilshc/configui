import { SectionCard } from '../../ui/SectionCard';
import { FormField } from '../../ui/FormField';
import { inputClass, selectClass, textareaClass, removeBtnClass } from '../../../utils/styles';
import type { TenantState, UIDbAction } from '../../../types/tenant';
import { createDefaultDbAction } from '../../../utils/tenantDefaults';

interface Props {
  sectionNumber: number;
  title: string;
  description: string;
  actions: UIDbAction[];
  onActionsChange: (actions: UIDbAction[]) => void;
  onRemoveSection: () => void;
}

function ActionEntry({
  action,
  onUpdate,
  onRemove,
}: {
  action: UIDbAction;
  onUpdate: (patch: Partial<UIDbAction>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-white flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
          {action.type} Action
        </span>
        <button onClick={onRemove} className={removeBtnClass}>
          Remove
        </button>
      </div>

      <div className="grid grid-cols-[120px_1fr] gap-3 items-start">
        <FormField label="Type" required>
          <select
            value={action.type}
            onChange={e => onUpdate({ type: e.target.value as UIDbAction['type'] })}
            className={selectClass}
          >
            <option value="PG-SQL">PG-SQL</option>
            <option value="MS-SQL">MS-SQL</option>
          </select>
        </FormField>
        <FormField label="Connection String" required hint="Literal value or $.<Group>.<Key> pointer">
          <input
            type="text"
            value={action.connectionString}
            onChange={e => onUpdate({ connectionString: e.target.value })}
            placeholder="$.PostgreSql.ConnectionString"
            className={inputClass}
          />
        </FormField>
      </div>

      <FormField label="SQL Script Paths" required hint="One .sql file path per line — executed in order">
        <textarea
          value={action.sqlScriptPaths}
          onChange={e => onUpdate({ sqlScriptPaths: e.target.value })}
          placeholder={'Config\\Queries\\PreMigrationScripts\\schema.sql\nConfig\\Queries\\PreMigrationScripts\\seed.sql'}
          className={`${textareaClass} min-h-[88px]`}
        />
      </FormField>
    </div>
  );
}

export function DbActionsSection({
  sectionNumber,
  title,
  description,
  actions,
  onActionsChange,
  onRemoveSection,
}: Props) {
  function addAction() {
    onActionsChange([...actions, createDefaultDbAction()]);
  }

  function removeAction(id: string) {
    onActionsChange(actions.filter(a => a.id !== id));
  }

  function updateAction(id: string, patch: Partial<UIDbAction>) {
    onActionsChange(actions.map(a => (a.id === id ? { ...a, ...patch } : a)));
  }

  return (
    <SectionCard
      number={sectionNumber}
      title={title}
      description={description}
      badge={
        <button onClick={onRemoveSection} className={`${removeBtnClass} text-xs`}>
          Remove Section
        </button>
      }
    >
      <div className="flex flex-col gap-3">
        {actions.map(action => (
          <ActionEntry
            key={action.id}
            action={action}
            onUpdate={patch => updateAction(action.id, patch)}
            onRemove={() => removeAction(action.id)}
          />
        ))}

        <button
          onClick={addAction}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-dashed border-gray-300 hover:border-gray-500 text-gray-400 hover:text-gray-700 text-sm transition-all hover:bg-gray-50"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Action
        </button>
      </div>
    </SectionCard>
  );
}
