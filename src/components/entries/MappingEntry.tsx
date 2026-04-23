import type { UIMappingEntry } from '../../types/mapping';
import { inputClass, selectClass, inlineInputClass, optionalBtnClass, removeBtnClass } from '../../utils/styles';
import { createEmptyTransform, createEmptyDependency } from '../../utils/defaults';
import { TransformForm } from '../sub/TransformForm';
import { DependencyForm } from '../sub/DependencyForm';

interface MappingEntryProps {
  entry: UIMappingEntry;
  index: number;
  canRemove: boolean;
  onChange: (entry: UIMappingEntry) => void;
  onRemove: () => void;
}

function SubSection({ title, onRemove, children }: { title: string; onRemove: () => void; children: React.ReactNode }) {
  return (
    <div className="border border-gray-200 rounded-xl p-3 bg-gray-50">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{title}</span>
        <button onClick={onRemove} className={removeBtnClass}>Remove</button>
      </div>
      {children}
    </div>
  );
}

export function MappingEntry({ entry, index, canRemove, onChange, onRemove }: MappingEntryProps) {
  function update(patch: Partial<UIMappingEntry>) {
    onChange({ ...entry, ...patch });
  }

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      {/* Header: source field ↔ target field */}
      <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200">
        <span className="w-5 h-5 rounded-full bg-gray-200 border border-gray-300 text-gray-600 text-xs flex items-center justify-center font-semibold shrink-0">
          {index + 1}
        </span>
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs text-gray-400 font-medium whitespace-nowrap shrink-0">Source</span>
            <input
              type="text"
              value={entry.sourceField}
              onChange={e => update({ sourceField: e.target.value })}
              placeholder="e.g. FormInstanceId  or  $FK"
              className={inlineInputClass}
            />
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs text-gray-400 font-medium whitespace-nowrap shrink-0">Target</span>
            <input
              type="text"
              value={entry.targetField}
              onChange={e => update({ targetField: e.target.value })}
              placeholder="e.g. plan_type_id"
              className={inlineInputClass}
            />
          </div>
        </div>
        {canRemove && (
          <button
            onClick={onRemove}
            title="Remove mapping"
            className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50 shrink-0"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>

      {/* Optional toggles + expanded areas */}
      <div className="px-4 py-3 flex flex-col gap-3">
        {/* Toggle buttons (only show if section isn't open yet) */}
        <div className="flex flex-wrap gap-2">
          {!entry.showTargetOpts && (
            <button onClick={() => update({ showTargetOpts: true })} className={optionalBtnClass}>
              + Target Options
            </button>
          )}
          {!entry.showTransform && (
            <button onClick={() => update({ showTransform: true })} className={optionalBtnClass}>
              + Transform
            </button>
          )}
          {!entry.showDependency && (
            <button onClick={() => update({ showDependency: true })} className={optionalBtnClass}>
              + Dependency (FK)
            </button>
          )}
        </div>

        {/* Target Options */}
        {entry.showTargetOpts && (
          <SubSection
            title="Target Options"
            onRemove={() => update({
              showTargetOpts: false,
              targetDataType: '',
              targetDefaultValue: '',
              targetRequired: false,
              targetFlags: '',
            })}
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Data Type</label>
                <select
                  value={entry.targetDataType}
                  onChange={e => update({ targetDataType: e.target.value })}
                  className={selectClass}
                >
                  <option value="">— none —</option>
                  <option value="int">int</option>
                  <option value="bigint">bigint</option>
                  <option value="datetime">datetime</option>
                  <option value="bool">bool</option>
                  <option value="float">float</option>
                  <option value="json">json</option>
                  <option value="string">string</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Default Value</label>
                <input
                  type="text"
                  value={entry.targetDefaultValue}
                  onChange={e => update({ targetDefaultValue: e.target.value })}
                  placeholder="e.g. params:tenant_id  or  $CurrentDateTime"
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Flags</label>
                <select
                  value={entry.targetFlags}
                  onChange={e => update({ targetFlags: e.target.value })}
                  className={selectClass}
                >
                  <option value="">— none —</option>
                  <option value="ValuesCommaSeparated">ValuesCommaSeparated</option>
                </select>
              </div>
              <div className="flex items-center gap-2 pt-5">
                <input
                  type="checkbox"
                  id={`required-${entry.id}`}
                  checked={entry.targetRequired}
                  onChange={e => update({ targetRequired: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 accent-gray-900"
                />
                <label htmlFor={`required-${entry.id}`} className="text-sm text-gray-700 cursor-pointer">
                  Required
                  <span className="block text-xs text-gray-400 font-normal">Skip row if null</span>
                </label>
              </div>
            </div>
          </SubSection>
        )}

        {/* Transform */}
        {entry.showTransform && (
          <SubSection
            title="Transform"
            onRemove={() => update({ showTransform: false, transform: createEmptyTransform() })}
          >
            <TransformForm
              transform={entry.transform}
              onChange={transform => update({ transform })}
            />
          </SubSection>
        )}

        {/* Dependency */}
        {entry.showDependency && (
          <SubSection
            title="Dependency — FK Lookup"
            onRemove={() => update({ showDependency: false, dependency: createEmptyDependency() })}
          >
            <DependencyForm
              dependency={entry.dependency}
              onChange={dependency => update({ dependency })}
            />
          </SubSection>
        )}
      </div>
    </div>
  );
}
