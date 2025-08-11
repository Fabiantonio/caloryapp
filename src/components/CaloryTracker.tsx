import { useMemo } from "react";
import { CaloriesDisplay } from "./CaloriesDisplay";
import { useActivity } from "../hooks/useActivity";

export function CaloryTracker() {
  const {state} = useActivity()
  const {activities} = state


  const caloriasConsumed = useMemo(
    () =>
      activities.reduce(
        (total, activity) =>
          activity.category === 1 ? total + activity.calories : total,
        0
      ),
    [activities]
  );

  const caloriasBurned = useMemo(
    () =>
      activities.reduce(
        (total, activity) =>
          activity.category === 2 ? total + activity.calories : total,
        0
      ),
    [activities]
  );

  const caloriasBalance = useMemo(
    () => caloriasConsumed - caloriasBurned,
    [activities]
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight mb-2 text-slate-900">
          Resumen Calórico
        </h2>
        <p className="text-slate-600 text-sm">
          Balance de tu actividad diaria
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center p-4 bg-slate-50 rounded-lg border border-slate-200">
          <CaloriesDisplay calories={caloriasConsumed} text="Consumidas" />
        </div>
        <div className="text-center p-4 bg-slate-50 rounded-lg border border-slate-200">
          <CaloriesDisplay calories={caloriasBurned} text="Quemadas" />
        </div>
        <div className={`text-center p-4 rounded-lg border ${
          caloriasBalance >= 0 
            ? "bg-orange-50 border-orange-200" 
            : "bg-emerald-50 border-emerald-200"
        }`}>
          <CaloriesDisplay calories={caloriasBalance} text="Balance" />
        </div>
      </div>
    </div>
  );
}
