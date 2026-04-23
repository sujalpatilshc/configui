import type { UIVariable } from '../../types/mapping';
import { inputClass, selectClass, textareaClass, inlineInputClass, optionalBtnClass, removeBtnClass } from '../../utils/styles';

interface VariableEntryProps {
  variable: UIVariable;
  index: number;
  canRemove: boolean;
  onChange: (variable: UIVariable) => void;
  onRemove: () => void;
}

export function VariableEntry({ variable, index, canRemove, onChange, onRemove }: VariableEntryProps) {
  function update(patch: Partial<UIVariable>) {
    onChange({ ...variable, ...patch });
  }

  const hasOptionals = variable.showDataType || variable.showValueProvider;

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      {/* Header: Name + Value */}
      <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200">
        <span className="w-5 h-5 rounded-full bg-gray-200 border border-gray-300 text-gray-600 text-xs flex items-center justify-center font-semibold shrink-0">
          {index + 1}
        </span>
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs text-gray-400 font-medium whitespace-nowrap shrink-0">Name</span>
            <input
              type="text"
              value={variable.name}
              onChange={e => update({ name: e.target.value })}
              placeholder="e.g. FormInstanceId"
              className={inlineInputClass}
            />
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs text-gray-400 font-medium whitespace-nowrap shrink-0">Value</span>
            <input
              type="text"
              value={variable.value}
              onChange={e => update({ value: e.target.value })}
              placeholder="e.g. params:FormInstanceId"
              className={inlineInputClass}
            />
          </div>
        </div>
        {canRemove && (
          <button
            onClick={onRemove}
            className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50 shrink-0"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Optional toggles */}
      {(!hasOptionals || !variable.showDataType || !variable.showValueProvider) && (
        <div className="px-4 pt-3 flex flex-wrap gap-2">
          {!variable.showDataType && (
            <button onClick={() => update({ showDataType: true })} className={optionalBtnClass}>
              + DataType
            </button>
          )}
          {!variable.showValueProvider && (
            <button onClick={() => update({ showValueProvider: true })} className={optionalBtnClass}>
              + ValueProvider
            </button>
          )}
        </div>
      )}

      {(variable.showDataType || variable.showValueProvider) && (
        <div className="px-4 pb-3 flex flex-col gap-3 mt-3">
          {/* DataType */}
          {variable.showDataType && (
            <div className="flex items-end gap-2">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Data Type</label>
                <input
                  type="text"
                  value={variable.dataType}
                  onChange={e => update({ dataType: e.target.value })}
                  placeholder="e.g. string, int"
                  className={inputClass}
                />
              </div>
              <button
                onClick={() => update({ showDataType: false, dataType: '' })}
                className={`${removeBtnClass} pb-2`}
              >
                Remove
              </button>
            </div>
          )}

          {/* ValueProvider */}
          {variable.showValueProvider && (
            <div className="border border-gray-200 rounded-xl p-3 bg-gray-50">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Value Provider</span>
                <button
                  onClick={() => update({ showValueProvider: false, vpType: '', vpConnection: '', vpQuery: '', vpField: '' })}
                  className={removeBtnClass}
                >
                  Remove
                </button>
              </div>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Type</label>
                    <select
                      value={variable.vpType}
                      onChange={e => update({ vpType: e.target.value })}
                      className={selectClass}
                    >
                      <option value="">Select…</option>
                      <option value="PG-SQL">PG-SQL</option>
                      <option value="MS-SQL">MS-SQL</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Connection</label>
                    <input
                      type="text"
                      value={variable.vpConnection}
                      onChange={e => update({ vpConnection: e.target.value })}
                      placeholder="$.PostgreSql.ConnectionString"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Query</label>
                  <textarea
                    value={variable.vpQuery}
                    onChange={e => update({ vpQuery: e.target.value })}
                    placeholder="SELECT COALESCE(MAX(id), 0) FROM current.my_table"
                    className={textareaClass}
                    style={{ minHeight: '60px' }}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Field</label>
                  <input
                    type="text"
                    value={variable.vpField}
                    onChange={e => update({ vpField: e.target.value })}
                    placeholder="e.g. max"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
