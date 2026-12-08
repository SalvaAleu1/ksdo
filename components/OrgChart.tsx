import { orgChart } from '@/lib/site';

export default function OrgChart() {
  const { board, auditor, executive, coordinators, departments, volunteers } = orgChart;

  return (
    <div className="orgchart" role="img" aria-label="KSDO organizational structure">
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
        {coordinators.map((item) => (
          <div className="org-node" key={item.role}>
            <strong>{item.role}</strong>
            {item.holder && <em>{item.holder}</em>}
          </div>
        ))}
      </div>

      <div className="org-connector" />

      <div className="org-tier org-tier-4">
        {departments.map((item) => (
          <div className="org-dept" key={item.role}>
            <div className="org-node">
              <strong>{item.role}</strong>
              {item.holder && <em>{item.holder}</em>}
            </div>
            {item.sub.length > 0 && (
              <div className="org-subs">
                {item.sub.map((name) => <span key={name}>{name}</span>)}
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
