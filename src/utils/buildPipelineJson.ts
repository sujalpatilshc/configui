import type { PipelineState, UIPipelineJob } from '../types/pipeline';

function buildJob(job: UIPipelineJob): object {
  const parentCode = job.showParentCode && job.parentCode.trim()
    ? job.parentCode.trim()
    : null;
  const isActive = job.showIsActive ? job.isActive : true;

  return {
    Code: job.code,
    Name: job.name || job.code,
    MappingFilePath: job.mappingFilePath,
    JsonPath: job.jsonPath || `$.${job.code}`,
    ParentCode: parentCode,
    IsActive: isActive,
  };
}

export function buildPipelineJson(state: PipelineState): object[] {
  return state.jobs.map(buildJob);
}
