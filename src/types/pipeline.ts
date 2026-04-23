export interface UIPipelineJob {
  id: string;
  code: string;
  name: string;
  mappingFilePath: string;
  jsonPath: string;
  parentCode: string;
  isActive: boolean;
  showParentCode: boolean;
  showIsActive: boolean;
}

export interface PipelineState {
  pipelineName: string;
  jobs: UIPipelineJob[];
}
