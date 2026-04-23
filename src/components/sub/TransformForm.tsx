import type { UITransform, UIReplaceValue } from '../../types/mapping';
import { generateId } from '../../utils/helpers';
import { inputClass, selectClass } from '../../utils/styles';

interface TransformFormProps {
  transform: UITransform;
  onChange: (transform: UITransform) => void;
}

function LabelRow({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
      {children}
    </label>
  );
}

export function TransformForm({ transform, onChange }: TransformFormProps) {
  function update(patch: Partial<UITransform>) {
    onChange({ ...transform, ...patch });
  }

  function addReplaceValue() {
    update({
      replaceValues: [...transform.replaceValues, { id: generateId(), oldValue: '', newValue: '' }],
    });
  }

  function removeReplaceValue(id: string) {
    update({ replaceValues: transform.replaceValues.filter(v => v.id !== id) });
  }

  function updateReplaceValue(id: string, patch: Partial<UIReplaceValue>) {
    update({
      replaceValues: transform.replaceValues.map(v => v.id === id ? { ...v, ...patch } : v),
    });
  }

  const isReplace = transform.type === 'replace' || transform.type === 'regx_replace';

  return (
    <div className="flex flex-col gap-3">
      {/* Type + DefaultValue */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <LabelRow>Transform Type</LabelRow>
          <select
            value={transform.type}
            onChange={e => update({ type: e.target.value as UITransform['type'] })}
            className={selectClass}
          >
            <option value="">Select type…</option>
            <option value="uppercase">uppercase</option>
            <option value="lowercase">lowercase</option>
            <option value="split">split</option>
            <option value="replace">replace</option>
            <option value="regx_replace">regx_replace</option>
            <option value="to_bool">to_bool</option>
            <option value="regx_select">regx_select</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <LabelRow>Default Value <span className="text-gray-400 normal-case tracking-normal font-normal">(optional)</span></LabelRow>
          <input
            type="text"
            value={transform.defaultValue}
            onChange={e => update({ defaultValue: e.target.value })}
            placeholder="Fallback when null/empty"
            className={inputClass}
          />
        </div>
      </div>

      {/* split params */}
      {transform.type === 'split' && (
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <LabelRow>Delimiter</LabelRow>
            <input
              type="text"
              value={transform.delimiter}
              onChange={e => update({ delimiter: e.target.value })}
              placeholder="e.g. |"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1">
            <LabelRow>Index (0-based)</LabelRow>
            <input
              type="text"
              value={transform.splitIndex}
              onChange={e => update({ splitIndex: e.target.value })}
              placeholder="e.g. 0"
              className={inputClass}
            />
          </div>
        </div>
      )}

      {/* replace / regx_replace params */}
      {isReplace && (
        <div className="flex flex-col gap-2">
          <LabelRow>
            {transform.type === 'regx_replace' ? 'Regex → Replacement Pairs' : 'Old → New Value Pairs'}
          </LabelRow>
          {transform.replaceValues.length > 0 && (
            <div className="grid grid-cols-[1fr_1fr_24px] gap-2 text-xs text-gray-400 font-medium">
              <span>{transform.type === 'regx_replace' ? 'Pattern (regex)' : 'Old Value'}</span>
              <span>New Value</span>
              <span></span>
            </div>
          )}
          {transform.replaceValues.map(v => (
            <div key={v.id} className="grid grid-cols-[1fr_1fr_24px] gap-2 items-center">
              <input
                type="text"
                value={v.oldValue}
                onChange={e => updateReplaceValue(v.id, { oldValue: e.target.value })}
                placeholder={transform.type === 'regx_replace' ? 'regex pattern' : 'null'}
                className={inputClass}
              />
              <input
                type="text"
                value={v.newValue}
                onChange={e => updateReplaceValue(v.id, { newValue: e.target.value })}
                placeholder="0"
                className={inputClass}
              />
              <button
                onClick={() => removeReplaceValue(v.id)}
                className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors rounded"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
          <button
            onClick={addReplaceValue}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 transition-colors w-fit mt-0.5"
          >
            <span className="w-4 h-4 rounded-full border border-gray-300 hover:border-gray-500 flex items-center justify-center">
              <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </span>
            Add Pair
          </button>
        </div>
      )}

      {/* to_bool params */}
      {transform.type === 'to_bool' && (
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <LabelRow>True Values (CSV)</LabelRow>
            <input
              type="text"
              value={transform.trueValues}
              onChange={e => update({ trueValues: e.target.value })}
              placeholder="1,Yes,yes,YES,True,true,TRUE"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1">
            <LabelRow>False Values (CSV)</LabelRow>
            <input
              type="text"
              value={transform.falseValues}
              onChange={e => update({ falseValues: e.target.value })}
              placeholder="0,No,no,NO,False,false,FALSE,null"
              className={inputClass}
            />
          </div>
        </div>
      )}

      {/* regx_select params */}
      {transform.type === 'regx_select' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <LabelRow>Regex Pattern</LabelRow>
            <input
              type="text"
              value={transform.regex}
              onChange={e => update({ regex: e.target.value })}
              placeholder="e.g. (\d+)"
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <LabelRow>Match Index (0-based, optional)</LabelRow>
              <input
                type="text"
                value={transform.regxMatch}
                onChange={e => update({ regxMatch: e.target.value })}
                placeholder="e.g. 0"
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1">
              <LabelRow>Capture Group (optional)</LabelRow>
              <input
                type="text"
                value={transform.regxGroup}
                onChange={e => update({ regxGroup: e.target.value })}
                placeholder="e.g. 1"
                className={inputClass}
              />
            </div>
          </div>
        </div>
      )}

      {/* uppercase / lowercase — no params, just show a note */}
      {(transform.type === 'uppercase' || transform.type === 'lowercase') && (
        <p className="text-xs text-gray-400 italic">
          No additional parameters needed — applies {transform.type} transformation to the source value.
        </p>
      )}
    </div>
  );
}
