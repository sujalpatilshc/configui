import { FormField } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';
import { inputClass, selectClass, textareaClass, optionalBtnClass, removeBtnClass } from '../../utils/styles';
import type { UITarget } from '../../types/mapping';

interface TargetSectionProps {
  target: UITarget;
  onChange: (target: UITarget) => void;
}

export function TargetSection({ target, onChange }: TargetSectionProps) {
  function update(patch: Partial<UITarget>) {
    onChange({ ...target, ...patch });
  }

  return (
    <SectionCard number={3} title="Target" description="Where to write transformed rows — PostgreSQL (Nova)">
      <div className="flex flex-col gap-4">
        {/* Type + TableName */}
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Type" required>
            <select
              value={target.type}
              onChange={e => update({ type: e.target.value as UITarget['type'] })}
              className={selectClass}
            >
              <option value="PG-SQL">PG-SQL</option>
              <option value="MS-SQL">MS-SQL</option>
            </select>
          </FormField>
          <FormField label="Table Name" required>
            <input
              type="text"
              value={target.tableName}
              onChange={e => update({ tableName: e.target.value })}
              placeholder="e.g. current.rx_plan_accumulators"
              className={inputClass}
            />
          </FormField>
        </div>

        {/* Connection */}
        <FormField label="Connection" required hint="$.PostgreSql.ConnectionString for Nova target">
          <input
            type="text"
            value={target.connection}
            onChange={e => update({ connection: e.target.value })}
            placeholder="$.PostgreSql.ConnectionString"
            className={inputClass}
          />
        </FormField>

        {/* Query */}
        <FormField
          label="Query"
          required
          hint="INSERT INTO … VALUES(@field1, @field2) — @params must match Target.Field names in Mappings"
        >
          <textarea
            value={target.query}
            onChange={e => update({ query: e.target.value })}
            placeholder="INSERT INTO current.my_table (col1, col2, tenant_id) VALUES(@col1, @col2, @tenant_id)"
            className={textareaClass}
          />
        </FormField>

        {/* Optional property buttons */}
        <div className="flex flex-wrap gap-2">
          {!target.showQueryExecutionType && (
            <button onClick={() => update({ showQueryExecutionType: true })} className={optionalBtnClass}>
              + QueryExecutionType
            </button>
          )}
          {!target.showKeyColumn && (
            <button onClick={() => update({ showKeyColumn: true })} className={optionalBtnClass}>
              + KeyColumn
            </button>
          )}
          {!target.showDataCheck && (
            <button onClick={() => update({ showDataCheck: true })} className={optionalBtnClass}>
              + DataCheck
            </button>
          )}
          {!target.showUniqueCheck && (
            <button onClick={() => update({ showUniqueCheck: true })} className={optionalBtnClass}>
              + UniqueCheck
            </button>
          )}
        </div>

        {/* QueryExecutionType */}
        {target.showQueryExecutionType && (
          <div className="flex items-end gap-2">
            <FormField label="Query Execution Type" className="flex-1">
              <select
                value={target.queryExecutionType}
                onChange={e => update({ queryExecutionType: e.target.value as UITarget['queryExecutionType'] })}
                className={selectClass}
              >
                <option value="">— select —</option>
                <option value="parameters">parameters (default — row-by-row)</option>
                <option value="copy">copy (bulk COPY loader)</option>
                <option value="upsert">upsert (merge, needs KeyColumn)</option>
              </select>
            </FormField>
            <button
              onClick={() => update({ showQueryExecutionType: false, queryExecutionType: '' })}
              className={`${removeBtnClass} pb-2`}
            >
              Remove
            </button>
          </div>
        )}

        {/* KeyColumn */}
        {target.showKeyColumn && (
          <div className="flex items-end gap-2">
            <FormField label="Key Column" hint="Required for upsert mode" className="flex-1">
              <input
                type="text"
                value={target.keyColumn}
                onChange={e => update({ keyColumn: e.target.value })}
                placeholder="e.g. id"
                className={inputClass}
              />
            </FormField>
            <button
              onClick={() => update({ showKeyColumn: false, keyColumn: '' })}
              className={`${removeBtnClass} pb-2`}
            >
              Remove
            </button>
          </div>
        )}

        {/* DataCheck */}
        {target.showDataCheck && (
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">DataCheck</p>
                <p className="text-xs text-gray-400 mt-0.5">Skips rows that already exist in target — makes reruns idempotent</p>
              </div>
              <button
                onClick={() => update({ showDataCheck: false, dataCheckFields: '' })}
                className={removeBtnClass}
              >
                Remove
              </button>
            </div>
            <FormField label="Fields (comma-separated)" hint="Composite natural key checked against a pre-loaded snapshot">
              <input
                type="text"
                value={target.dataCheckFields}
                onChange={e => update({ dataCheckFields: e.target.value })}
                placeholder="e.g. bpv_version_1up, rx_plan_coverage_level_1up, rx_plan_network_tier_id"
                className={inputClass}
              />
            </FormField>
          </div>
        )}

        {/* UniqueCheck */}
        {target.showUniqueCheck && (
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">UniqueCheck</p>
                <p className="text-xs text-gray-400 mt-0.5">Deduplicates rows within the current batch (in-memory hashset)</p>
              </div>
              <button
                onClick={() => update({ showUniqueCheck: false, uniqueCheckFields: '' })}
                className={removeBtnClass}
              >
                Remove
              </button>
            </div>
            <FormField label="Fields (comma-separated)" hint="Keys used to build the in-memory deduplication set">
              <input
                type="text"
                value={target.uniqueCheckFields}
                onChange={e => update({ uniqueCheckFields: e.target.value })}
                placeholder="e.g. bundle_name"
                className={inputClass}
              />
            </FormField>
          </div>
        )}
      </div>
    </SectionCard>
  );
}
