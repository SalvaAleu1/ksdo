import { orgChart } from '@/lib/site';

function Node({ title, holder, className = '' }: { title: string; holder?: string; className?: string }) {
  return <div className={`ksdo-org-node ${className}`}><strong>{title}</strong>{holder && <span>{holder}</span>}</div>;
}

export default function OrgChart() {
  const { board, auditor, executive, coordinators, departments, volunteers } = orgChart;
  const program = coordinators.find((item) => item.role === 'Program Coordinator');
  const project = coordinators.find((item) => item.role === 'Project Manager');
  const finance = coordinators.find((item) => item.role === 'Finance Manager');

  return (
    <div className="ksdo-org-chart" aria-label="KSDO organizational structure">
      <div className="ksdo-org-board"><Node title={board.role} holder={board.note} className="ksdo-org-board-node" /></div>
      <div className="ksdo-org-governance">
        <Node title={executive.role} holder={executive.holder} />
        <Node title={auditor.role} holder={auditor.note} />
      </div>
      <div className="ksdo-org-management">
        {[program, project, finance].map((item) => item && <Node key={item.role} title={item.role} holder={item.holder} />)}
      </div>
      <div className="ksdo-org-departments">
        {departments.map((item) => (
          <div className="ksdo-org-department" key={item.role}>
            <Node title={item.role} holder={item.holder} className="ksdo-org-department-node" />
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
