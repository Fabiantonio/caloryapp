import { useState, useEffect } from "react";
import type { Dispatch, ChangeEvent, FormEvent } from "react";

import { v4 as uuidv4 } from "uuid";
import { categories } from "../data/category";
import type { Activity } from "../types";
import type { ActivityActions, ActivityState } from "../reducers/activity-reducer";

type FormProps = {
  dispatch: Dispatch<ActivityActions>;
  state: ActivityState;
};

const initialState: Activity = {
  id: uuidv4(),
  category: 1,
  name: "",
  calories: 0,
};

export const Form = ({ dispatch, state }: FormProps) => {
  const [activity, setActivity] = useState<Activity>(initialState);

  useEffect(() => {
    if (state.activeId) {
      const selectedActivity = state.activities.filter(
        (stateActivity) => stateActivity.id === state.activeId
      )[0];
      setActivity(selectedActivity);
    }
  }, [state.activeId]);

  const handleChange = (
    e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>
  ) => {
    const isNumberField = ["category", "calories"].includes(e.target.id);

    setActivity({
      ...activity,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value,
    });
  };

  const isValidActivity = () => {
    const { name, calories } = activity;
    return name.trim() !== "" && calories > 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    dispatch({
      type: "save-activity",
      payload: { newActivity: activity },
    });

    setActivity({
      ...initialState,
      id: uuidv4(),
    });
  };

  const handleCancel = () => {
    dispatch({ type: "set-activeId", payload: { id: "" } });
    setActivity({
      ...initialState,
      id: uuidv4(),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight mb-2 text-slate-900">
          {state.activeId ? "Editar Actividad" : "Registrar Actividad"}
        </h2>
        <p className="text-slate-600 text-sm">
          {state.activeId 
            ? "Modifica los datos de tu actividad" 
            : "Agrega una nueva comida o ejercicio a tu registro diario"
          }
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="category" className="text-sm font-medium text-slate-700">
            Categoría
          </label>
          <select
            className="w-full h-10 px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950 transition-colors"
            id="category"
            value={activity.category}
            onChange={handleChange}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-slate-700">
            Actividad
          </label>
          <input
            id="name"
            type="text"
            className="w-full h-10 px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950 transition-colors placeholder:text-slate-500"
            placeholder={activity.category === 1 ? "Ej. Desayuno, Almuerzo, Cena..." : "Ej. Correr, Gimnasio, Natación..."}
            value={activity.name}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="calories" className="text-sm font-medium text-slate-700">
            Calorías
          </label>
          <input
            id="calories"
            type="number"
            className="w-full h-10 px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950 transition-colors placeholder:text-slate-500"
            placeholder="Ej. 300"
            value={activity.calories}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-3">
          <button
            type="submit"
            className="w-full h-10 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={!isValidActivity()}
          >
            {state.activeId 
              ? `Actualizar ${activity.category === 1 ? "Comida" : "Ejercicio"}`
              : `Guardar ${activity.category === 1 ? "Comida" : "Ejercicio"}`
            }
          </button>

          {state.activeId && (
            <button
              type="button"
              onClick={handleCancel}
              className="w-full h-10 bg-white text-slate-700 text-sm font-medium border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 transition-colors"
            >
              Cancelar Edición
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
