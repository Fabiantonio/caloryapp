import { useReducer } from "react";
import { Form } from "./components/Form"
import { ActivityList } from "./components/ActivityList";
import { CaloryTracker } from "./components/CaloryTracker";
import { activityReducer, initialState } from "./reducers/activity-reducer";

function App() {

  const [state, dispatch] = useReducer(activityReducer, initialState) 

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-2">
            Contador de Calorías
          </h1>
          <p className="text-slate-600 text-lg">
            Controla tu ingesta y gasto calórico diario
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <Form dispatch={dispatch} state={state} />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <CaloryTracker activities={state.activities} />
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <ActivityList activities={state.activities} dispatch={dispatch} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
