import { FormField } from '../ui/FormField';
import { inputClass, optionalBtnClass, removeBtnClass } from '../../utils/styles';
import type { UIPipelineJob } from '../../types/pipeline';

interface Props {
  job: UIPipelineJob;
  index: number;
  onChange: (updated: UIPipelineJob) => void;
  onRemove: () => void;
}

export function PipelineJobEntry({ job, index, onChange, onRemove }: Props) {
  function update(patch: Partial<UIPipelineJob>) {
    onChange({ ...job, ...patch });
  }

  function handleCodeChange(code: string) {
    const updates: Partial<UIPipelineJob> = { code };
    if (!job.name || job.name === job.code) updates.name = code;
    if (!job.jsonPath || job.jsonPath === `$.${job.code}`) updates.jsonPath = `$.${code}`;
    update(updates);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 text-xs flex items-center justify-center font-semibold shrink-0">
            {index + 1}
          </span>
          <span className="text-sm font-medium text-gray-700">
            {job.code || <span className="text-gray-400 italic font-normal">Job {index + 1}</span>}
          </span>
          {!job.isActive && job.showIsActive && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 font-medium">inactive</span>
          )}
        </div>
        <button
          onClick={onRemove}
          className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded"
          title="Remove job"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="px-4 py-4 flex flex-col gap-3">
        {/* Code + Name */}
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Code" required>
            <input
              type="text"
              value={job.code}
              onChange={e => handleCodeChange(e.target.value)}
              placeholder="e.g. Blueprint"
              className={inputClass}
            />
          </FormField>
          <FormField label="Name" hint="Defaults to Code if empty">
            <input
              type="text"
              value={job.name}
              onChange={e => update({ name: e.target.value })}
              placeholder={job.code || 'Friendly name'}
              className={inputClass}
            />
          </FormField>
        </div>

        {/* MappingFilePath */}
        <FormField label="Mapping File Path" required hint="Config\\MappingFiles\\<area>\\<file>.json">
          <input
            type="text"
            value={job.mappingFilePath}
            onChange={e => update({ mappingFilePath: e.target.value })}
            placeholder="Config\\MappingFiles\\BaseEntities\\BlueprintMapping.json"
            className={inputClass}
          />
        </FormField>

        {/* JsonPath */}
        <FormField label="Json Path" required hint="Key inside the mapping file — usually $.Code">
          <input
            type="text"
            value={job.jsonPath}
            onChange={e => update({ jsonPath: e.target.value })}
            placeholder={job.code ? `$.${job.code}` : '$.JobCode'}
            className={inputClass}
          />
        </FormField>

        {/* Optional buttons */}
        <div className="flex flex-wrap gap-2 pt-1">
          {!job.showParentCode && (
            <button onClick={() => update({ showParentCode: true })} className={optionalBtnClass}>
              + ParentCode
            </button>
          )}
          {!job.showIsActive && (
            <button onClick={() => update({ showIsActive: true })} className={optionalBtnClass}>
              + IsActive
            </button>
          )}
        </div>

        {/* Optional fields */}
        {(job.showParentCode || job.showIsActive) && (
          <div className="border border-gray-100 rounded-lg p-3 bg-gray-50 flex flex-col gap-3">
            {job.showParentCode && (
              <div className="flex items-end gap-2">
                <FormField
                  label="Parent Code"
                  hint="Comma-separated Code values this job depends on — parents run first"
                  className="flex-1"
                >
                  <input
                    type="text"
                    value={job.parentCode}
                    onChange={e => update({ parentCode: e.target.value })}
                    placeholder="Blueprint  or  Blueprint,BlueprintVersion"
                    className={inputClass}
                  />
                </FormField>
                <button
                  onClick={() => update({ showParentCode: false, parentCode: '' })}
                  className={`${removeBtnClass} pb-2`}
                >
                  Remove
                </button>
              </div>
            )}

            {job.showIsActive && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Is Active</span>
                  <button
                    onClick={() => update({ isActive: !job.isActive })}
                    className={`w-9 h-5 rounded-full transition-all relative flex items-center ${job.isActive ? 'bg-gray-900' : 'bg-gray-300'}`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full bg-white shadow-sm transition-all absolute ${job.isActive ? 'left-[18px]' : 'left-[2px]'}`} />
                  </button>
                  <span className="text-xs text-gray-500">{job.isActive ? 'true' : 'false — job is disabled'}</span>
                </div>
                <button
                  onClick={() => update({ showIsActive: false, isActive: true })}
                  className={removeBtnClass}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
