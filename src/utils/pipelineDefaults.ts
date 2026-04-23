import type { UIPipelineJob, PipelineState } from '../types/pipeline';
import { generateId } from './helpers';

export function createDefaultJob(): UIPipelineJob {
  return {
    id: generateId(),
    code: '',
    name: '',
    mappingFilePath: '',
    jsonPath: '',
    parentCode: '',
    isActive: true,
    showParentCode: false,
    showIsActive: false,
  };
}

export const defaultPipelineState: PipelineState = {
  pipelineName: '',
  jobs: [],
};
