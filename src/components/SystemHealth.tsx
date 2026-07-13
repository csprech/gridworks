import type { SystemHealth as SystemHealthModel } from '../lib/quality';

export function SystemHealth({ health }: { health: SystemHealthModel }) {
  return <section className="system-health"><div className="panel-heading"><span>System health</span><b>Live</b></div>{Object.entries(health).map(([name, check]) => <div className="health-row" key={name}><span>{name}</span><div><b className={`health-state health-state--${check.state}`}>{check.state}</b><p>{check.message}</p></div></div>)}</section>;
}
