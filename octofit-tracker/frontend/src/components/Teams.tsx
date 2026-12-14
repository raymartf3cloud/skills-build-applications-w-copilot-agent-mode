import { CapabilityCard } from './CapabilityCard.js';

type TeamsResponse = {
  teams: Array<{ name: string; members?: unknown[] }>;
};

export default function Teams() {
  return (
    <CapabilityCard<TeamsResponse>
      title="Teams"
      description="Manage teams and members."
      endpoint="/api/teams"
      emptyText="No teams found."
      selectItems={(response) => response.teams.map((team) => `${team.name}${team.members?.length ? ` - ${team.members.length} members` : ''}`)}
    />
  );
}
