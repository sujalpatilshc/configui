// ─── Source ───────────────────────────────────────────────────────────────

export interface UISourceVariable {
  id: string;
  placeholder: string; // e.g. "@FormInstanceId"
  variableName: string; // e.g. "FormInstanceId"
}

export interface UISource {
  type: 'MS-SQL' | 'PG-SQL' | 'Json';
  tableName: string;
  query: string;
  connection: string;
  variables: UISourceVariable[];
  batchSize: string;
  batchNumber: string;
  showVariables: boolean;
  showBatchSize: boolean;
  showBatchNumber: boolean;
}

// ─── Target ───────────────────────────────────────────────────────────────

export interface UITarget {
  type: 'PG-SQL' | 'MS-SQL';
  tableName: string;
  query: string;
  connection: string;
  queryExecutionType: '' | 'parameters' | 'copy' | 'upsert';
  keyColumn: string;
  dataCheckFields: string; // comma-separated
  uniqueCheckFields: string; // comma-separated
  showQueryExecutionType: boolean;
  showKeyColumn: boolean;
  showDataCheck: boolean;
  showUniqueCheck: boolean;
}

// ─── Transform ────────────────────────────────────────────────────────────

export interface UIReplaceValue {
  id: string;
  oldValue: string;
  newValue: string;
}

export type TransformType =
  | 'uppercase'
  | 'lowercase'
  | 'split'
  | 'replace'
  | 'regx_replace'
  | 'to_bool'
  | 'regx_select';

export interface UITransform {
  type: TransformType | '';
  defaultValue: string;
  // split params
  delimiter: string;
  splitIndex: string;
  // replace / regx_replace params
  replaceValues: UIReplaceValue[];
  // to_bool params
  trueValues: string;
  falseValues: string;
  // regx_select params
  regex: string;
  regxMatch: string;
  regxGroup: string;
}

// ─── Dependency ───────────────────────────────────────────────────────────

export interface UIDependency {
  tableName: string;
  query: string;
  field: string;
  referenceField: string;
}

// ─── Mapping Entry ────────────────────────────────────────────────────────

export interface UIMappingEntry {
  id: string;
  sourceField: string;
  targetField: string;
  targetDataType: string;
  targetDefaultValue: string;
  targetRequired: boolean;
  targetFlags: string; // comma-separated
  showTargetOpts: boolean;
  showTransform: boolean;
  showDependency: boolean;
  transform: UITransform;
  dependency: UIDependency;
}

// ─── Variable ─────────────────────────────────────────────────────────────

export interface UIVariable {
  id: string;
  name: string;
  value: string;
  dataType: string;
  showDataType: boolean;
  showValueProvider: boolean;
  vpType: string;
  vpConnection: string;
  vpQuery: string;
  vpField: string;
}

// ─── App State (passed to buildJson) ──────────────────────────────────────

export interface AppState {
  jobCode: string;
  source: UISource;
  target: UITarget;
  mappings: UIMappingEntry[];
  variables: UIVariable[];
  showVariablesSection: boolean;
}
