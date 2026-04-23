import { SectionCard } from '../../ui/SectionCard';
import { FormField } from '../../ui/FormField';
import { inputClass, optionalBtnClass, removeBtnClass } from '../../../utils/styles';
import type { TenantState, UITenantParam } from '../../../types/tenant';
import { createDefaultParam } from '../../../utils/tenantDefaults';

interface Props {
  state: TenantState;
  onChange: (patch: Partial<TenantState>) => void;
}

export function ParametersSection({ state, onChange }: Props) {
  function updateParam(id: string, patch: Partial<UITenantParam>) {
    onChange({
      customParams: state.customParams.map(p => (p.id === id ? { ...p, ...patch } : p)),
    });
  }

  function addParam() {
    onChange({ customParams: [...state.customParams, createDefaultParam()] });
  }

  function removeParam(id: string) {
    onChange({ customParams: state.customParams.filter(p => p.id !== id) });
  }

  return (
    <SectionCard
      number={2}
      title="Parameters"
      description="Key/value map exposed inside mapping files as params:<key>"
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="tenant_id" required hint="Written to tenant_id column of every target table">
            <input
              type="text"
              value={state.tenantId}
              onChange={e => onChange({ tenantId: e.target.value })}
              placeholder="e.g. b1-group"
              className={inputClass}
            />
          </FormField>
          <FormField label="user_name" required hint="Used for created_by / updated_by audit columns">
            <input
              type="text"
              value={state.userName}
              onChange={e => onChange({ userName: e.target.value })}
              placeholder="e.g. ashish.raut"
              className={inputClass}
            />
          </FormField>
        </div>

        {/* Optional custom params */}
        {!state.showCustomParams ? (
          <button
            onClick={() => onChange({ showCustomParams: true })}
            className={optionalBtnClass}
          >
            + Custom Parameters
          </button>
        ) : (
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Custom Parameters</p>
                <p className="text-xs text-gray-400 mt-0.5">Additional params:{'<key>'} values</p>
              </div>
              <button
                onClick={() => onChange({ showCustomParams: false, customParams: [] })}
                className={removeBtnClass}
              >
                Remove
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {state.customParams.length > 0 && (
                <div className="grid grid-cols-[1fr_1fr_24px] gap-2 text-xs text-gray-400 font-medium mb-0.5">
                  <span>Key</span>
                  <span>Value</span>
                  <span />
                </div>
              )}
              {state.customParams.map(p => (
                <div key={p.id} className="grid grid-cols-[1fr_1fr_24px] gap-2 items-center">
                  <input
                    type="text"
                    value={p.key}
                    onChange={e => updateParam(p.id, { key: e.target.value })}
                    placeholder="key"
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={p.value}
                    onChange={e => updateParam(p.id, { value: e.target.value })}
                    placeholder="value"
                    className={inputClass}
                  />
                  <button
                    onClick={() => removeParam(p.id)}
                    className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors rounded"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              <button
                onClick={addParam}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 transition-colors w-fit mt-1"
              >
                <span className="w-4 h-4 rounded-full border border-gray-300 hover:border-gray-500 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
                Add Parameter
              </button>
            </div>
          </div>
        )}
      </div>
    </SectionCard>
  );
}
