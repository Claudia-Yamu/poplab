import { weeklyPlan } from "@/data/weeklyPlan";

export default function FocusCard() {
  const today = new Date().getDay();

  const plan = weeklyPlan[today];

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">
        Today's Focus
      </h2>

      <p className="mt-5 text-3xl font-semibold text-blue-600">
        {plan.focus}
      </p>

      <p className="mt-4 text-gray-500">
        {plan.coachTip}
      </p>
    </div>
  );
}