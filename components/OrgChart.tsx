import { orgChart } from '@/lib/site';

function Node({ title, className = '' }: { title: string; className?: string }) {
  return <div className={`ksdo-org-node ${className}`}><strong>{title}</strong></div>;
}

export default function OrgChart() {
  const { board, auditor, executive, coordinators, departments, volunteers } = orgChart;
  const program = coordinators.find((item) => item.role === 'Program Coordinator');
  const project = coordinators.find((item) => item.role === 'Project Manager');
  const finance = coordinators.find((item) => item.role === 'Finance Manager');

  return (
    <div className="ksdo-org-chart" aria-label="KSDO organizational structure">
      <div className="ksdo-org-board"><Node title={board.role} className="ksdo-org-board-node" /></div>
      <div className="ksdo-org-governance">
        <Node title={executive.role} />
        <Node title={auditor.role} />
      </div>
      <div className="ksdo-org-management">
        {[program, project, finance].map((item) => item && <Node key={item.role} title={item.role} />)}
      </div>
      <div className="ksdo-org-departments">
        {departments.map((item) => (
          <div className="ksdo-org-department" key={item.role}>
            <Node title={item.role} className="ksdo-org-department-node" />
            {item.sub.map((name) => (
              <div className="ksdo-org-subtree" key={name}>
                <Node title={name} className="ksdo-org-sub-node" />
                {name === 'Assistants' && <Node title={volunteers} className="ksdo-org-volunteers-node" />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
