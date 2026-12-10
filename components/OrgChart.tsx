import { orgChart } from '@/lib/site';

export default function OrgChart() {
  const { board, auditor, executive, coordinators, departments, volunteers } = orgChart;
  const program = coordinators.find((item) => item.role === 'Program Coordinator');
  const project = coordinators.find((item) => item.role === 'Project Manager');
  const finance = coordinators.find((item) => item.role === 'Finance Manager');

  return (
    <div className="orgchart orgchart-reference" role="img" aria-label="KSDO organizational structure">
      <div className="orgchart-board-row">
        <div className="org-node org-node-board"><strong>{board.role}</strong></div>
      </div>

      <div className="orgchart-governance">
        <div className="orgchart-governance-line" />
        <div className="orgchart-governance-nodes">
          <div className="org-node org-node-exec">
            <strong>{executive.role}</strong>
          </div>
          <div className="org-node org-node-audit">
            <strong>{auditor.role}</strong>
          </div>
        </div>
      </div>

      <div className="orgchart-management">
        <div className="orgchart-management-line" />
        <div className="orgchart-management-nodes">
          <div className="org-node"><strong>{program?.role}</strong></div>
          <div className="org-node org-node-project"><strong>{project?.role}</strong></div>
          <div className="org-node"><strong>{finance?.role}</strong></div>
        </div>
      </div>

      <div className="orgchart-department-branch" />
      <div className="orgchart-departments">
        {departments.map((item) => (
          <div className="orgchart-department" key={item.role}>
            <div className="org-node org-node-department"><strong>{item.role}</strong></div>
            {item.sub.length > 0 && (
              <div className="orgchart-subordinates">
                {item.sub.map((name) => <div className="org-node org-node-subordinate" key={name}>{name}</div>)}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="orgchart-volunteers">
        <div className="orgchart-volunteer-line" />
        <div className="org-node org-node-subordinate">{volunteers}</div>
      </div>
    </div>
  );
}
