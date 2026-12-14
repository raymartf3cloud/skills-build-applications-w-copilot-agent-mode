import { CapabilityCard } from './CapabilityCard.js';

type WorkoutsResponse = {
  suggestions: Array<{ title: string; reason?: string }>;
};

export default function Workouts() {
  return (
    <CapabilityCard<WorkoutsResponse>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      endpoint="/api/workouts/suggestions/mona%40example.com"
      emptyText="No workout suggestions found."
      selectItems={(response) => response.suggestions.map((suggestion) =>
        `${suggestion.title}${suggestion.reason ? ` - ${suggestion.reason}` : ''}`)}
    />
  );
}
