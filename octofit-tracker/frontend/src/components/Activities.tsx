import { CapabilityCard } from './CapabilityCard.js';

type ActivitiesResponse = {
  activities: Array<{ type: string; minutes: number; points: number }>;
};

export default function Activities() {
  return (
    <CapabilityCard<ActivitiesResponse>
      title="Activities"
      description="Track student activity minutes and points."
      endpoint="/api/activities"
      emptyText="No activities found."
      selectItems={(response) => response.activities.map((activity) =>
        `${activity.type} - ${activity.minutes} minutes - ${activity.points} points`)}
    />
  );
}
