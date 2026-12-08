import { orgChart } from '@/lib/site';

// Organogram rendered from lib/site.ts, following the chart in the KSDO organizational profile.
export default function OrgChart() {
  const { board, auditor, executive, coordinators, departments, volunteers } = orgChart;
  return (
    <div className="orgchart" role="img" aria-label="KSDO organogram">
      <div className="org-tier">
        <div className="org-node org-node-board">
          <strong>{board.role}</strong>
          <span>{board.note}</span>
        </div>
      </div>
      <div className="org-connector" />
      <div className="org-tier org-tier-2">
        <div className="org-node org-node-exec">
          <strong>{executive.role}</strong>
          <em>{executive.holder}</em>
          <span>{executive.note}</span>
        </div>
        <div className="org-node org-node-audit">
          <strong>{auditor.role}</strong>
          <span>{auditor.note}</span>
        </div>
      </div>
      <div className="org-connector" />
      <div className="org-tier org-tier-3">
        {coordinators.map((c) => (
          <div className="org-node" key={c.role}>
            <strong>{c.role}</strong>
            {c.holder && <em>{c.holder}</em>}
          </div>
        ))}
      </div>
      <div className="org-connector" />
      <div className="org-tier org-tier-4">
        {departments.map((d) => (
          <div className="org-dept" key={d.role}>
            <div className="org-node">
              <strong>{d.role}</strong>
              {d.holder && <em>{d.holder}</em>}
            </div>
            {d.sub.length > 0 && (
              <div className="org-subs">
                {d.sub.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="org-volunteers">
        <span>{volunteers}</span>
      </div>
    </div>
  );
}
