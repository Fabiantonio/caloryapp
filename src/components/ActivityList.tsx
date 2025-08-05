import { Activity } from "../types";
import { categories } from "../data/category";
import { Dispatch } from "react";
import { ActivityActions } from "../reducers/activity-reducer";

type ActivityListProps = {
  activities: Activity[];
  dispatch: Dispatch<ActivityActions>;
};

export const ActivityList = ({ activities, dispatch }: ActivityListProps) => {
  const categoryName = (category: Activity["category"]) =>
    categories.map((cat) => (cat.id === category ? cat.name : ""));

  const handleEdit = (id: Activity["id"]) => {
    dispatch({ type: "set-activeId", payload: { id } });
  };

  const isEmptyActivities = activities.length === 0;return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight mb-2 text-slate-900">
          Actividades Registradas
        </h2>
        <p className="text-slate-600 text-sm">
          Historial de comidas y ejercicios del día
        </p>
      </div>

      {activities.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-slate-500 text-sm">
            No hay actividades registradas aún
          </div>
          <p className="text-slate-400 text-xs mt-1">
            Comienza agregando tu primera comida o ejercicio
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {activities.map((activity) => (
            <div key={activity.id} className="border border-slate-200 rounded-lg p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  activity.category === 1 ? "bg-emerald-500" : "bg-orange-500"
                }`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                      activity.category === 1 
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20" 
                        : "bg-orange-50 text-orange-700 ring-1 ring-orange-600/20"
                    }`}>
                      {categoryName(activity.category)}
                    </span>
                  </div>
                  <h3 className="font-medium text-sm text-slate-900 truncate">{activity.name}</h3>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {activity.calories} calorías
                  </p>
                </div>
              </div>
              <button 
                    onClick={() => handleEdit(activity.id)}
                    className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 bg-slate-100 border border-slate-200 rounded-md hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 transition-colors"
                  >
                    Editar
                  </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
