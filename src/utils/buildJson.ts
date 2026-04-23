import type { AppState, UIMappingEntry, UIVariable } from '../types/mapping';

function buildMappingEntry(m: UIMappingEntry): object {
  const source: Record<string, unknown> = { Field: m.sourceField };

  const target: Record<string, unknown> = { Field: m.targetField };

  if (m.showTargetOpts) {
    if (m.targetDataType) target.DataType = m.targetDataType;
    if (m.targetDefaultValue) target.DefaultValue = m.targetDefaultValue;
    if (m.targetRequired) target.Required = true;
    if (m.targetFlags) {
      const flags = m.targetFlags.split(',').map(f => f.trim()).filter(Boolean);
      if (flags.length) target.Flags = flags;
    }
  }

  if (m.showTransform && m.transform.type) {
    const transform: Record<string, unknown> = { Type: m.transform.type };
    if (m.transform.defaultValue) transform.DefaultValue = m.transform.defaultValue;

    const params: Record<string, unknown> = {};
    switch (m.transform.type) {
      case 'split':
        if (m.transform.delimiter) params.delimiter = m.transform.delimiter;
        if (m.transform.splitIndex) params.index = m.transform.splitIndex;
        break;
      case 'replace':
      case 'regx_replace': {
        const vals = m.transform.replaceValues
          .filter(v => v.oldValue || v.newValue)
          .map(v => ({ oldValue: v.oldValue, newValue: v.newValue }));
        if (vals.length) params.values = vals;
        break;
      }
      case 'to_bool':
        if (m.transform.trueValues) params.true_values = m.transform.trueValues;
        if (m.transform.falseValues) params.false_values = m.transform.falseValues;
        break;
      case 'regx_select':
        if (m.transform.regex) params.regex = m.transform.regex;
        if (m.transform.regxMatch) params.match = m.transform.regxMatch;
        if (m.transform.regxGroup) params.group = m.transform.regxGroup;
        break;
      default:
        break;
    }
    if (Object.keys(params).length) transform.Parameters = params;
    target.Transform = transform;
  }

  if (m.showDependency && m.dependency.tableName) {
    target.Dependency = {
      TableName: m.dependency.tableName,
      Query: m.dependency.query,
      Field: m.dependency.field,
      ReferenceField: m.dependency.referenceField,
    };
  }

  return { Source: source, Target: target };
}

function buildVariable(v: UIVariable): object {
  const obj: Record<string, unknown> = { Name: v.name };
  if (v.value) obj.Value = v.value;
  if (v.showDataType && v.dataType) obj.DataType = v.dataType;
  if (v.showValueProvider && v.vpType) {
    obj.ValueProvider = {
      Type: v.vpType,
      Connection: v.vpConnection,
      Query: v.vpQuery,
      Field: v.vpField,
    };
  }
  return obj;
}

export function buildJson(state: AppState): object {
  const { jobCode, source, target, mappings, variables, showVariablesSection } = state;
  const code = jobCode.trim() || 'JobCode';

  // Build source
  const sourceObj: Record<string, unknown> = {
    Type: source.type,
    TableName: source.tableName,
    Query: source.query,
    Connection: source.connection,
  };

  if (source.showVariables && source.variables.length > 0) {
    const vars: Record<string, string> = {};
    for (const v of source.variables) {
      if (v.placeholder && v.variableName) vars[v.placeholder] = v.variableName;
    }
    if (Object.keys(vars).length) sourceObj.Variables = vars;
  }

  if (source.showBatchSize && source.batchSize) {
    sourceObj.BatchSize = parseInt(source.batchSize, 10);
  }
  if (source.showBatchNumber && source.batchNumber) {
    sourceObj.BatchNumber = parseInt(source.batchNumber, 10);
  }

  // Build target
  const targetObj: Record<string, unknown> = {
    Type: target.type,
    TableName: target.tableName,
    Query: target.query,
    Connection: target.connection,
  };

  if (target.showQueryExecutionType && target.queryExecutionType) {
    targetObj.QueryExecutionType = target.queryExecutionType;
  }
  if (target.showKeyColumn && target.keyColumn) {
    targetObj.KeyColumn = target.keyColumn;
  }
  if (target.showDataCheck && target.dataCheckFields) {
    const fields = target.dataCheckFields.split(',').map(f => f.trim()).filter(Boolean);
    if (fields.length) targetObj.DataCheck = { Fields: fields };
  }
  if (target.showUniqueCheck && target.uniqueCheckFields) {
    const fields = target.uniqueCheckFields.split(',').map(f => f.trim()).filter(Boolean);
    if (fields.length) targetObj.UniqueCheck = { Fields: fields };
  }

  // Build mappings
  const mappingsArr = mappings.map(buildMappingEntry);

  // Build variables
  const varsArr = showVariablesSection
    ? variables.filter(v => v.name).map(buildVariable)
    : [];

  const jobConfig: Record<string, unknown> = {
    Source: sourceObj,
    Target: targetObj,
    Mappings: mappingsArr,
  };

  if (varsArr.length) jobConfig.Variables = varsArr;

  return { [code]: jobConfig };
}
