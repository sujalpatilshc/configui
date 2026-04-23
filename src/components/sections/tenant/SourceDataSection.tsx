import { SectionCard } from '../../ui/SectionCard';
import { FormField } from '../../ui/FormField';
import { inputClass, textareaClass } from '../../../utils/styles';
import type { TenantState, UISourceDataEntry } from '../../../types/tenant';

interface Props {
  state: TenantState;
  onChange: (patch: Partial<TenantState>) => void;
}

function EntryCard({
  entry,
  onUpdate,
}: {
  entry: UISourceDataEntry;
  onUpdate: (patch: Partial<UISourceDataEntry>) => void;
}) {
  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${entry.enabled ? 'border-gray-200 bg-white' : 'border-gray-200 bg-gray-50'}`}>
      {/* Toggle header */}
      <button
        onClick={() => onUpdate({ enabled: !entry.enabled })}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors text-left"
      >
        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-all ${entry.enabled ? 'bg-gray-900 border-gray-900' : 'border-gray-300 bg-white'}`}>
          {entry.enabled && (
            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <span className={`text-sm font-medium ${entry.enabled ? 'text-gray-900' : 'text-gray-500'}`}>
          {entry.key}
        </span>
        <span className="text-xs text-gray-400 ml-auto">
          {entry.enabled ? 'enabled' : 'click to enable'}
        </span>
      </button>

      {/* Fields shown when enabled */}
      {entry.enabled && (
        <div className="px-4 pb-4 flex flex-col gap-3 border-t border-gray-100">
          <div className="pt-3">
            <FormField label="Path" required hint="Windows-style path to the CSV, relative to the executable">
              <input
                type="text"
                value={entry.path}
                onChange={e => onUpdate({ path: e.target.value })}
                placeholder={`Data\\BE\\<tenant>\\${entry.key === 'BluePrints' ? 'Foundation' : entry.key}.csv`}
                className={inputClass}
              />
            </FormField>
          </div>
          <FormField label="Columns" required hint="One column name per line — each becomes params:<ColumnName>">
            <textarea
              value={entry.columns}
              onChange={e => onUpdate({ columns: e.target.value })}
              placeholder={'FoundationFolderName\nFoundationTemplateName\nFolderVersionNumber'}
              className={`${textareaClass} min-h-[96px]`}
            />
          </FormField>
        </div>
      )}
    </div>
  );
}

export function SourceDataSection({ state, onChange }: Props) {
  function updateEntry(id: string, patch: Partial<UISourceDataEntry>) {
    onChange({
      sourceEntries: state.sourceEntries.map(e => (e.id === id ? { ...e, ...patch } : e)),
    });
  }

  const enabledCount = state.sourceEntries.filter(e => e.enabled).length;

  return (
    <SectionCard
      number={4}
      title="Source Data"
      description="CSV files driving per-row pipeline iteration. Each row's columns become params:<ColumnName>."
      badge={
        enabledCount > 0 ? (
          <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-medium">
            {enabledCount} enabled
          </span>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-2">
        {state.sourceEntries.map(entry => (
          <EntryCard
            key={entry.id}
            entry={entry}
            onUpdate={patch => updateEntry(entry.id, patch)}
          />
        ))}
      </div>
    </SectionCard>
  );
}
