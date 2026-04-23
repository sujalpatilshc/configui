import type { UISource, UITarget, UIMappingEntry, UIVariable, UITransform, UIDependency } from '../types/mapping';
import { generateId } from './helpers';

const emptyTransform: UITransform = {
  type: '',
  defaultValue: '',
  delimiter: '',
  splitIndex: '',
  replaceValues: [],
  trueValues: '',
  falseValues: '',
  regex: '',
  regxMatch: '',
  regxGroup: '',
};

const emptyDependency: UIDependency = {
  tableName: '',
  query: '',
  field: '',
  referenceField: '',
};

export function createDefaultMapping(): UIMappingEntry {
  return {
    id: generateId(),
    sourceField: '',
    targetField: '',
    targetDataType: '',
    targetDefaultValue: '',
    targetRequired: false,
    targetFlags: '',
    showTargetOpts: false,
    showTransform: false,
    showDependency: false,
    transform: { ...emptyTransform, replaceValues: [] },
    dependency: { ...emptyDependency },
  };
}

export function createEmptyTransform(): UITransform {
  return { ...emptyTransform, replaceValues: [] };
}

export function createEmptyDependency(): UIDependency {
  return { ...emptyDependency };
}

export function createDefaultVariable(): UIVariable {
  return {
    id: generateId(),
    name: '',
    value: '',
    dataType: '',
    showDataType: false,
    showValueProvider: false,
    vpType: '',
    vpConnection: '',
    vpQuery: '',
    vpField: '',
  };
}

export const defaultSource: UISource = {
  type: 'MS-SQL',
  tableName: '',
  query: '',
  connection: '',
  variables: [],
  batchSize: '',
  batchNumber: '',
  showVariables: false,
  showBatchSize: false,
  showBatchNumber: false,
};

export const defaultTarget: UITarget = {
  type: 'PG-SQL',
  tableName: '',
  query: '',
  connection: '',
  queryExecutionType: '',
  keyColumn: '',
  dataCheckFields: '',
  uniqueCheckFields: '',
  showQueryExecutionType: false,
  showKeyColumn: false,
  showDataCheck: false,
  showUniqueCheck: false,
};
