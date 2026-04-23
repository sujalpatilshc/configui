import { FormField } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';
import { inputClass, selectClass, textareaClass, optionalBtnClass, removeBtnClass } from '../../utils/styles';
import type { UISource, UISourceVariable } from '../../types/mapping';
import { generateId } from '../../utils/helpers';

interface SourceSectionProps {
  source: UISource;
  onChange: (source: UISource) => void;
}

export function SourceSection({ source, onChange }: SourceSectionProps) {
  function update(patch: Partial<UISource>) {
    onChange({ ...source, ...patch });
  }

  function addVariable() {
    update({
      variables: [...source.variables, { id: generateId(), placeholder: '', variableName: '' }],
    });
  }

  function removeVariable(id: string) {
    update({ variables: source.variables.filter(v => v.id !== id) });
  }

  function updateVariable(id: string, patch: Partial<UISourceVariable>) {
    update({ variables: source.variables.map(v => v.id === id ? { ...v, ...patch } : v) });
  }

  return (
    <SectionCard number={2} title="Source" description="Where to read data from — MS-SQL (Benefits-1 read side)">
      <div className="flex flex-col gap-4">
        {/* Type + TableName */}
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Type" required>
            <select
              value={source.type}
              onChange={e => update({ type: e.target.value as UISource['type'] })}
              className={selectClass}
            >
              <option value="MS-SQL">MS-SQL</option>
              <option value="PG-SQL">PG-SQL</option>
              <option value="Json">Json</option>
            </select>
          </FormField>
          <FormField label="Table Name" required>
            <input
              type="text"
              value={source.tableName}
              onChange={e => update({ tableName: e.target.value })}
              placeholder="e.g. com.RxCostShareList"
              className={inputClass}
            />
          </FormField>
        </div>

        {/* Connection */}
        <FormField label="Connection" required hint="$.MsSql.ConnectionString  or  $.MsSql.RPTConnectionString">
          <input
            type="text"
            value={source.connection}
            onChange={e => update({ connection: e.target.value })}
            placeholder="$.MsSql.RPTConnectionString"
            className={inputClass}
          />
        </FormField>

        {/* Query */}
        <FormField label="Query" required hint='Inline SQL  or  file:Config\Queries\MyFile.sql'>
          <textarea
            value={source.query}
            onChange={e => update({ query: e.target.value })}
            placeholder="SELECT FormInstanceId, NetworkTier FROM com.MyTable WHERE FormInstanceId IN (@FormInstanceId)"
            className={textareaClass}
          />
        </FormField>

        {/* Optional property buttons */}
        <div className="flex flex-wrap gap-2">
          {!source.showVariables && (
            <button onClick={() => update({ showVariables: true })} className={optionalBtnClass}>
              + Variables
            </button>
          )}
          {!source.showBatchSize && (
            <button onClick={() => update({ showBatchSize: true })} className={optionalBtnClass}>
              + BatchSize
            </button>
          )}
          {!source.showBatchNumber && (
            <button onClick={() => update({ showBatchNumber: true })} className={optionalBtnClass}>
              + BatchNumber
            </button>
          )}
        </div>

        {/* Variables */}
        {source.showVariables && (
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Variables</p>
                <p className="text-xs text-gray-400 mt-0.5">SQL @placeholder → Variable name mapping</p>
              </div>
              <button
                onClick={() => update({ showVariables: false, variables: [] })}
                className={removeBtnClass}
              >
                Remove
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {source.variables.length > 0 && (
                <div className="grid grid-cols-[1fr_1fr_24px] gap-2 text-xs text-gray-400 font-medium mb-0.5">
                  <span>Placeholder (@name)</span>
                  <span>Variable Name</span>
                  <span></span>
                </div>
              )}
              {source.variables.map(v => (
                <div key={v.id} className="grid grid-cols-[1fr_1fr_24px] gap-2 items-center">
                  <input
                    type="text"
                    value={v.placeholder}
                    onChange={e => updateVariable(v.id, { placeholder: e.target.value })}
                    placeholder="@FormInstanceId"
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={v.variableName}
                    onChange={e => updateVariable(v.id, { variableName: e.target.value })}
                    placeholder="FormInstanceId"
                    className={inputClass}
                  />
                  <button
                    onClick={() => removeVariable(v.id)}
                    className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors rounded"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              <button
                onClick={addVariable}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 transition-colors w-fit mt-1"
              >
                <span className="w-4 h-4 rounded-full border border-gray-300 hover:border-gray-500 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
                Add Variable
              </button>
            </div>
          </div>
        )}

        {/* BatchSize + BatchNumber */}
        {(source.showBatchSize || source.showBatchNumber) && (
          <div className="grid grid-cols-2 gap-4">
            {source.showBatchSize && (
              <div className="flex items-end gap-2">
                <FormField label="Batch Size" hint="Default: 5000" className="flex-1">
                  <input
                    type="number"
                    value={source.batchSize}
                    onChange={e => update({ batchSize: e.target.value })}
                    placeholder="5000"
                    className={inputClass}
                  />
                </FormField>
                <button
                  onClick={() => update({ showBatchSize: false, batchSize: '' })}
                  className={`${removeBtnClass} pb-2`}
                >
                  Remove
                </button>
              </div>
            )}
            {source.showBatchNumber && (
              <div className="flex items-end gap-2">
                <FormField label="Batch Number" hint="Default: 1 (starting offset)" className="flex-1">
                  <input
                    type="number"
                    value={source.batchNumber}
                    onChange={e => update({ batchNumber: e.target.value })}
                    placeholder="1"
                    className={inputClass}
                  />
                </FormField>
                <button
                  onClick={() => update({ showBatchNumber: false, batchNumber: '' })}
                  className={`${removeBtnClass} pb-2`}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </SectionCard>
  );
}
