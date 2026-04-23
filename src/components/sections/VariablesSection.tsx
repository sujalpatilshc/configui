import type { UIVariable } from '../../types/mapping';
import { SectionCard } from '../ui/SectionCard';
import { VariableEntry } from '../entries/VariableEntry';
import { createDefaultVariable } from '../../utils/defaults';

interface VariablesSectionProps {
  variables: UIVariable[];
  onChange: (variables: UIVariable[]) => void;
  onRemoveSection: () => void;
}

export function VariablesSection({ variables, onChange, onRemoveSection }: VariablesSectionProps) {
  function addVariable() {
    onChange([...variables, createDefaultVariable()]);
  }

  function updateVariable(id: string, updated: UIVariable) {
    onChange(variables.map(v => v.id === id ? updated : v));
  }

  function removeVariable(id: string) {
    onChange(variables.filter(v => v.id !== id));
  }

  return (
    <SectionCard
      number={5}
      title="Variables"
      description="Runtime values surfaced as SQL @placeholders — populated once per pipeline iteration from CSV columns or tenant params"
      badge={
        <button
          onClick={onRemoveSection}
          className="text-xs text-gray-400 hover:text-red-500 transition-colors px-2 py-1 rounded-lg hover:bg-red-50 shrink-0"
        >
          Remove Section
        </button>
      }
    >
      <div className="flex flex-col gap-3">
        {/* Column header hint */}
        <div className="hidden sm:grid grid-cols-2 gap-4 px-4 text-xs text-gray-400 font-medium">
          <span className="pl-7">Name</span>
          <span>Value</span>
        </div>

        {variables.map((v, i) => (
          <VariableEntry
            key={v.id}
            variable={v}
            index={i}
            canRemove={variables.length > 1}
            onChange={updated => updateVariable(v.id, updated)}
            onRemove={() => removeVariable(v.id)}
          />
        ))}

        <button
          onClick={addVariable}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-dashed border-gray-300 hover:border-gray-500 text-gray-400 hover:text-gray-700 text-sm transition-all hover:bg-gray-50"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Variable
        </button>
      </div>
    </SectionCard>
  );
}
