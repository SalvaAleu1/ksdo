import { orgChart } from '@/lib/site';

export default function OrgChart() {
  const { board, auditor, executive, coordinators, departments, volunteers } = orgChart;
  return (
    <div className="organogram" aria-label="KSDO organizational structure">
      <div className="org-level">
        <div className="org-card org-board">
          <strong>{board.role}</strong>
          <span>{board.note}</span>
        </div>
      </div>
      <div className="org-stem" />
      <div className="org-level">
        <div className="org-card org-exec">
          <strong>{executive.role}</strong>
          <span>{executive.holder}</span>
          <span>{executive.note}</span>
        </div>
        <div className="org-card org-audit">
          <strong>{auditor.role}</strong>
          <span>{auditor.note}</span>
        </div>
      </div>
      <div className="org-stem" />
      <div className="org-level org-management">
        {coordinators.map((item) => (
          <div className="org-card" key={item.role}>
            <strong>{item.role}</strong>
            {item.holder && <span>{item.holder}</span>}
          </div>
        ))}
      </div>
      <div className="org-stem" />
      <div className="org-units">
        {departments.map((item) => (
          <div className="org-unit" key={item.role}>
            <div className="org-card">
              <strong>{item.role}</strong>
              {item.holder && <span>{item.holder}</span>}
            </div>
            {item.sub.length > 0 && (
              <>
                <div className="org-unit-stem" />
                <div className="org-support">{item.sub.join(' · ')}</div>
              </>
            )}
          </div>
        ))}
      </div>
      <div className="org-bottom"><span>{volunteers}</span></div>
    </div>
  );
}
