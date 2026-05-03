import type { Activity } from "../types/counter";

const activities = [
  {
    id: "min",
    title: "Минимальная",
  },
  {
    id: "low",
    title: "Низкая",
  },
  {
    id: "mid",
    title: "Средняя",
  },
  {
    id: "high",
    title: "Высокая",
  },
  {
    id: "very-high",
    title: "Очень высокая",
  },
];

type ActivityFieldsetProps = {
  activity: Activity;
  onChange: (activity: Activity) => void;
};

export function ActivityFieldset({ activity, onChange }: ActivityFieldsetProps) {
  return (
    <fieldset className="form__group">
      <legend className="form__legend h2">Физическая активность</legend>
      {activities.map((item) => (
        <div className="form__radio" key={item.id}>
          <input
            type="radio"
            name="activity"
            id={item.id}
            value={item.id}
            checked={item.id === activity}
            onChange={() => onChange(item.id as Activity)}
          />
          <label className="text" htmlFor={item.id}>
            {item.title} 
          </label>
        </div>
      ))}
    </fieldset>
  );
}
