type Page = 'home' | 'mapping' | 'pipeline' | 'tenant';

interface Props {
  onNavigate: (page: Page) => void;
}

interface CardDef {
  page: Page;
  layer: string;
  title: string;
  description: string;
  details: string[];
  icon: React.ReactNode;
}

const cards: CardDef[] = [
  {
    page: 'tenant',
    layer: 'Layer 1 · Tenant Config',
    title: 'Tenant Config Builder',
    description: 'Top-level entry point for the entire migration.',
    details: [
      'DB connection strings (MsSql / PostgreSql)',
      'Source data CSV paths and column whitelists',
      'Pipeline file roster and execution order',
      'Pre / post migration SQL scripts',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    page: 'pipeline',
    layer: 'Layer 2 · Pipeline Config',
    title: 'Pipeline Config Builder',
    description: 'Ordered list of migration jobs sharing a theme.',
    details: [
      'Job code, name, and mapping file path',
      'JsonPath for locating jobs inside mapping files',
      'ParentCode dependency wiring (FK ordering)',
      'IsActive toggle to disable individual jobs',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
  },
  {
    page: 'mapping',
    layer: 'Layer 3 · Mapping Config',
    title: 'Mapping Config Builder',
    description: 'The actual ETL unit — defines how one source table becomes one target table.',
    details: [
      'Source query (MS-SQL / PG-SQL / JSON)',
      'Per-column mapping rules and data-type coercion',
      '7 transform strategies + FK dependency lookups',
      'DataCheck / UniqueCheck for idempotent reruns',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
];

export default function Home({ onNavigate }: Props) {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center text-white font-bold text-sm shadow shrink-0">
            NM
          </div>
          <div>
            <h1 className="text-base font-semibold text-gray-900 leading-none">Nova Migration Config Studio</h1>
            <p className="text-xs text-gray-400 mt-0.5">Generate JSON configuration files for the Nova Data Migration pipeline</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12 flex flex-col gap-10">

        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900">Choose a Config Builder</h2>
          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            The migration system uses three nested config layers. Start with Tenant Config to wire up
            connections and pipelines, or jump straight to Mapping Config to define an ETL job.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map(card => (
            <div
              key={card.page}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-300 transition-all flex flex-col"
            >
              {/* Card header */}
              <div className="px-5 pt-5 pb-4 border-b border-gray-100">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center shrink-0">
                    {card.icon}
                  </div>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider bg-gray-100 px-2 py-1 rounded-full whitespace-nowrap">
                    {card.layer}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-gray-900">{card.title}</h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{card.description}</p>
              </div>

              {/* Feature list */}
              <div className="px-5 py-4 flex-1">
                <ul className="flex flex-col gap-1.5">
                  {card.details.map(d => (
                    <li key={d} className="flex items-start gap-2 text-xs text-gray-500">
                      <svg className="w-3 h-3 text-gray-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="px-5 pb-5">
                <button
                  onClick={() => onNavigate(card.page)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-gray-900 hover:bg-gray-800 active:bg-gray-950 text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
                >
                  Open Builder
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture note */}
        <div className="bg-white border border-gray-200 rounded-2xl px-6 py-5 shadow-sm">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Execution Flow</p>
          <div className="flex items-center gap-2 flex-wrap text-sm text-gray-600">
            <span className="px-3 py-1.5 bg-gray-100 rounded-lg font-medium text-gray-700">Tenant Config</span>
            <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="px-3 py-1.5 bg-gray-100 rounded-lg font-medium text-gray-700">Pipeline Files</span>
            <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="px-3 py-1.5 bg-gray-100 rounded-lg font-medium text-gray-700">Mapping Files</span>
            <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 font-medium">PostgreSQL Target</span>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Downloaded JSON files are saved to <code className="font-mono text-gray-500 bg-gray-100 px-1 py-0.5 rounded">downloadedjsons/</code> in the project root.
          </p>
        </div>
      </main>
    </div>
  );
}
