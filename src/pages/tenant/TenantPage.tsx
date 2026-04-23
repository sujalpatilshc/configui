import { useState } from 'react';
import type { TenantState } from '../../types/tenant';
import { buildTenantJson } from '../../utils/buildTenantJson';
import { defaultTenantState, createDefaultDbAction } from '../../utils/tenantDefaults';
import { SectionCard } from '../../components/ui/SectionCard';
import { FormField } from '../../components/ui/FormField';
import { ParametersSection } from '../../components/sections/tenant/ParametersSection';
import { DbConnectionsSection } from '../../components/sections/tenant/DbConnectionsSection';
import { SourceDataSection } from '../../components/sections/tenant/SourceDataSection';
import { PipelineConfigSection } from '../../components/sections/tenant/PipelineConfigSection';
import { DbActionsSection } from '../../components/sections/tenant/DbActionsSection';

interface Props {
  onBack: () => void;
}

export function TenantPage({ onBack }: Props) {
  const [state, setState] = useState<TenantState>(defaultTenantState);
  const [preview, setPreview] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  function patch(updates: Partial<TenantState>) {
    setState(s => ({ ...s, ...updates }));
  }

  const jsonData = buildTenantJson(state);
  const jsonPreview = JSON.stringify(jsonData, null, 2);

  async function handleDownload() {
    const name = state.tenantName.trim() || 'tenant';
    const filename = `${name}-${Date.now()}.json`;
    const json = JSON.stringify(jsonData, null, 2);

    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);

    await fetch('/api/save-json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename, data: jsonData, folder: 'tenant' }),
    }).catch(() => {});

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  }

  // Section numbers shift based on which optional sections are visible
  const preActionsNumber = 7;
  const postActionsNumber = state.showPreActions ? 8 : 7;

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex flex-col">

      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-8 h-8 rounded-lg border border-gray-200 hover:border-gray-400 flex items-center justify-center text-gray-500 hover:text-gray-800 transition-all"
              title="Back to Home"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-xl bg-gray-900 flex items-center justify-center text-white font-bold text-xs shadow shrink-0">
              TC
            </div>
            <div>
              <h1 className="text-base font-semibold text-gray-900 leading-none">Tenant Config Builder</h1>
              <p className="text-xs text-gray-400 mt-0.5">Nova Data Migration — Layer 1 · Tenant File Generator</p>
            </div>
          </div>
          <button
            onClick={() => setPreview(v => !v)}
            className="text-xs px-3 py-1.5 rounded-lg border border-gray-300 hover:border-gray-500 text-gray-500 hover:text-gray-800 transition-all flex items-center gap-1.5 bg-white"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            {preview ? 'Hide Preview' : 'JSON Preview'}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 flex gap-6 items-start">

        {/* Form column */}
        <div className="flex-1 flex flex-col gap-5 min-w-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Create Tenant Config File</h2>
            <p className="text-sm text-gray-400 mt-1">
              Top-level entry point for the migration. One file per tenant — configures connections, pipelines,
              and source data. Required fields are always visible; optional sections expand on demand.
            </p>
          </div>

          {/* 1. Tenant Name */}
          <SectionCard
            number={1}
            title="Tenant Name"
            description="Friendly identifier used in logs and as the output filename"
          >
            <input
              type="text"
              value={state.tenantName}
              onChange={e => patch({ tenantName: e.target.value })}
              placeholder="e.g. b1-group"
              className="bg-white border border-gray-200 hover:border-gray-400 focus:border-gray-500 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors w-full"
            />
            <p className="text-xs text-gray-400 mt-2">
              File location: <code className="font-mono text-gray-500 bg-gray-100 px-1 py-0.5 rounded">
                Config/TenantsConfig/{state.tenantName.trim() || '<tenant-name>'}.json
              </code>
            </p>
          </SectionCard>

          {/* 2. Parameters */}
          <ParametersSection state={state} onChange={patch} />

          {/* 3. DB Connections */}
          <DbConnectionsSection state={state} onChange={patch} />

          {/* 4. Source Data */}
          <SourceDataSection state={state} onChange={patch} />

          {/* 5. Pipeline Config */}
          <PipelineConfigSection state={state} onChange={patch} />

          {/* 6. Pre-Migration DB Actions (optional) */}
          {!state.showPreActions ? (
            <button
              onClick={() => patch({ showPreActions: true, preActions: [createDefaultDbAction()] })}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-gray-300 hover:border-gray-500 text-gray-400 hover:text-gray-700 text-sm transition-all hover:bg-gray-50"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Pre-Migration DB Actions
            </button>
          ) : (
            <DbActionsSection
              sectionNumber={preActionsNumber}
              title="Pre-Migration DB Actions"
              description="DDL/DML scripts to run before any pipeline starts"
              actions={state.preActions}
              onActionsChange={preActions => patch({ preActions })}
              onRemoveSection={() => patch({ showPreActions: false, preActions: [] })}
            />
          )}

          {/* 7. Post-Migration DB Actions (optional) */}
          {!state.showPostActions ? (
            <button
              onClick={() => patch({ showPostActions: true, postActions: [createDefaultDbAction()] })}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-gray-300 hover:border-gray-500 text-gray-400 hover:text-gray-700 text-sm transition-all hover:bg-gray-50"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Post-Migration DB Actions
            </button>
          ) : (
            <DbActionsSection
              sectionNumber={postActionsNumber}
              title="Post-Migration DB Actions"
              description="DDL/DML scripts to run after all pipelines complete — cleanup, derived fields, field-change history"
              actions={state.postActions}
              onActionsChange={postActions => patch({ postActions })}
              onRemoveSection={() => patch({ showPostActions: false, postActions: [] })}
            />
          )}

          {/* Download */}
          <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
            <button
              onClick={handleDownload}
              className={`w-full flex items-center justify-center gap-2.5 font-semibold py-3.5 rounded-xl transition-all text-sm shadow-md ${
                downloaded
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : 'bg-gray-900 hover:bg-gray-800 active:bg-gray-950 text-white'
              }`}
            >
              {downloaded ? (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Downloaded!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download JSON
                </>
              )}
            </button>
            <p className="text-center text-xs text-gray-400">
              Downloads to browser <span className="mx-1 text-gray-300">·</span> also saves to{' '}
              <code className="font-mono text-gray-500">downloadedjsons/tenant/</code>
            </p>
          </div>
        </div>

        {/* JSON Preview panel */}
        {preview && (
          <div className="w-80 shrink-0 hidden lg:block">
            <div className="sticky top-24">
              <div className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden shadow-xl">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-800">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Live Preview</span>
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                </div>
                <pre className="text-xs text-emerald-400 p-4 overflow-auto max-h-[72vh] font-mono leading-relaxed bg-gray-950">
                  {jsonPreview}
                </pre>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
