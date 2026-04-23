import type { UIDependency } from '../../types/mapping';
import { inputClass, textareaClass } from '../../utils/styles';

interface DependencyFormProps {
  dependency: UIDependency;
  onChange: (dep: UIDependency) => void;
}

export function DependencyForm({ dependency, onChange }: DependencyFormProps) {
  function update(patch: Partial<UIDependency>) {
    onChange({ ...dependency, ...patch });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Table Name</label>
          <input
            type="text"
            value={dependency.tableName}
            onChange={e => update({ tableName: e.target.value })}
            placeholder="e.g. current.plan_type"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Field (FK value column)</label>
          <input
            type="text"
            value={dependency.field}
            onChange={e => update({ field: e.target.value })}
            placeholder="e.g. plan_type_1up"
            className={inputClass}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          Reference Field
          <span className="text-gray-400 normal-case tracking-normal font-normal ml-1">(comma-separated for composite keys)</span>
        </label>
        <input
          type="text"
          value={dependency.referenceField}
          onChange={e => update({ referenceField: e.target.value })}
          placeholder="e.g. plan_type_name  or  coverage_level_name,form_instance_id"
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Query</label>
        <textarea
          value={dependency.query}
          onChange={e => update({ query: e.target.value })}
          placeholder="SELECT plan_type_1up, plan_type_name FROM current.plan_type"
          className={textareaClass}
          style={{ minHeight: '60px' }}
        />
        <p className="text-xs text-gray-400">Runs against target connection on first use; result cached for the run.</p>
      </div>
    </div>
  );
}
