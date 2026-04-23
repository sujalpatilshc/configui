import type { UIMappingEntry } from '../../types/mapping';
import { SectionCard } from '../ui/SectionCard';
import { MappingEntry } from '../entries/MappingEntry';
import { createDefaultMapping } from '../../utils/defaults';

interface MappingsSectionProps {
  mappings: UIMappingEntry[];
  onChange: (mappings: UIMappingEntry[]) => void;
}

export function MappingsSection({ mappings, onChange }: MappingsSectionProps) {
  function addMapping() {
    onChange([...mappings, createDefaultMapping()]);
  }

  function updateMapping(id: string, updated: UIMappingEntry) {
    onChange(mappings.map(m => m.id === id ? updated : m));
  }

  function removeMapping(id: string) {
    onChange(mappings.filter(m => m.id !== id));
  }

  return (
    <SectionCard
      number={4}
      title="Mappings"
      description="Per-column rules — Source field → Target field with optional transforms and FK lookups"
      badge={
        <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full shrink-0">
          {mappings.length} {mappings.length === 1 ? 'mapping' : 'mappings'}
        </span>
      }
    >
      <div className="flex flex-col gap-3">
        {/* Column header hint */}
        <div className="hidden sm:grid grid-cols-2 gap-4 px-4 text-xs text-gray-400 font-medium">
          <span className="pl-7">Source.Field</span>
          <span>Target.Field</span>
        </div>

        {mappings.map((m, i) => (
          <MappingEntry
            key={m.id}
            entry={m}
            index={i}
            canRemove={mappings.length > 1}
            onChange={updated => updateMapping(m.id, updated)}
            onRemove={() => removeMapping(m.id)}
          />
        ))}

        <button
          onClick={addMapping}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-dashed border-gray-300 hover:border-gray-500 text-gray-400 hover:text-gray-700 text-sm transition-all hover:bg-gray-50"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Mapping
        </button>

        {/* Special tokens reference */}
        <div className="mt-1 p-3 bg-gray-50 rounded-xl border border-gray-200">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Special Source Tokens</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {[
              ['$FK', 'FK lookup via Dependency'],
              ['$index', 'Current row index (1-based)'],
              ['$', 'No source — use DefaultValue only'],
              ['$created_by', 'Audit column (no real source)'],
              ['$tenant_id', 'Audit column (no real source)'],
              ['$CurrentDateTime', 'Use as DefaultValue, not Field'],
            ].map(([token, desc]) => (
              <div key={token} className="flex gap-1.5 items-baseline">
                <code className="text-xs text-gray-700 font-mono bg-gray-100 px-1 py-0.5 rounded shrink-0">{token}</code>
                <span className="text-xs text-gray-400">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
