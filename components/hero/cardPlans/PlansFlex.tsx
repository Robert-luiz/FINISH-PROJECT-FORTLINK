"use client";
import PlanCard from "./PlanCard";
import { PLANS } from "./plans";

export default function PlansFlex() {
  return (
     <div
      className="
        w-full mt-10
        flex flex-col md:max-w-95 lg:max-w-150
        lg:flex-row lg:flex-wrap
        gap-6
      "
    >
      {PLANS.map((plan, index) => (
        <PlanCard
          key={plan.id}
          title={plan.title}
          speed={plan.speed}
          price={plan.price}
          highlight={plan.highlight}
          delay={0.1 * (index + 1)}
        />
      ))}
    </div>
  );
}
