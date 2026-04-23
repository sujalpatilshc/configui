import { SectionCard } from '../../ui/SectionCard';
import { PipelineJobEntry } from '../../entries/PipelineJobEntry';
import type { UIPipelineJob } from '../../../types/pipeline';
import { createDefaultJob } from '../../../utils/pipelineDefaults';

interface Props {
  jobs: UIPipelineJob[];
  onChange: (jobs: UIPipelineJob[]) => void;
}

export function JobsSection({ jobs, onChange }: Props) {
  function addJob() {
    onChange([...jobs, createDefaultJob()]);
  }

  function removeJob(id: string) {
    onChange(jobs.filter(j => j.id !== id));
  }

  function updateJob(id: string, updated: UIPipelineJob) {
    onChange(jobs.map(j => (j.id === id ? updated : j)));
  }

  return (
    <SectionCard
      number={2}
      title="Jobs"
      description="Ordered list of migration jobs. ParentCode controls execution order within this pipeline."
      badge={
        jobs.length > 0 ? (
          <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-medium">
            {jobs.length}
          </span>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-3">
        {jobs.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No jobs yet — click below to add the first one.</p>
        )}

        {jobs.map((job, i) => (
          <PipelineJobEntry
            key={job.id}
            job={job}
            index={i}
            onChange={updated => updateJob(job.id, updated)}
            onRemove={() => removeJob(job.id)}
          />
        ))}

        <button
          onClick={addJob}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-gray-300 hover:border-gray-500 text-gray-400 hover:text-gray-700 text-sm transition-all hover:bg-gray-50"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Job
        </button>
      </div>
    </SectionCard>
  );
}
