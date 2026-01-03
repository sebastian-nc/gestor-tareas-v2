import { useState } from 'react'

interface Tarea {
  id: string;
  text: string;
  completed: boolean;
}

import './App.css'
import { TarjetaInformacion } from './components/TarjetaInformacion';
import { TarjetaTarea } from './components/TarjetaTarea';
import { useLocalStorage } from './hook/useLocalStorage';
import { Layout } from './layout';

function App() {

  const [tareas, setTareas] = useLocalStorage<Tarea[]>('tareas', []);
  const [filtro, setFiltro] = useState<'all' | 'completed' | 'pending'>('all');


  function agregarTarea(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const tarea = e.currentTarget.tarea.value.trim();
    if (tarea.length == 0) return;

    const nuevaTarea = { id: crypto.randomUUID(), text: tarea, completed: false };
    setTareas([...tareas, nuevaTarea]);

    // Limpiar el input
    e.currentTarget.tarea.value = '';
  }

  function eliminarTarea(id: string) {
    setTareas([...tareas.filter(tarea => tarea.id !== id)]);
  }

  function completarTarea(id: string) {
    setTareas([...tareas.map(tarea => tarea.id === id ? {
      ...tarea,
      completed: true
    } : tarea)]);
  }

  function descompletarTarea(id: string) {
    setTareas([...tareas.map(tarea => tarea.id === id ? {
      ...tarea,
      completed: false
    } : tarea)]);
  }

  // Calcular estadísticas
  const totalTareas = tareas.length.toString();
  const tareasCompletadas = tareas.reduce((acum, tarea) => tarea.completed ? acum + 1 : acum, 0).toString();
  const tareasPendientes = tareas.reduce((acum, tarea) => !tarea.completed ? acum + 1 : acum, 0).toString();

  // Tareas filtradas
  const tareasFiltro = tareas.filter((tarea) => {
    if (filtro == 'all') return true;
    if (filtro == 'completed' && tarea.completed) return true;
    if (filtro == 'pending' && !tarea.completed) return true;
    return false;
  });

  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="text-center text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-sky-500 to-blue-700 mb-10">
          Gestor de Tareas
        </h1>

        <section className="mb-10 bg-white/40 backdrop-blur-sm border border-white/20 shadow-xl rounded-3xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-sky-500 rounded-full"></span>
            Estadísticas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <TarjetaInformacion title="Creadas" text={totalTareas} />
            <TarjetaInformacion title="Completadas" text={tareasCompletadas} />
            <TarjetaInformacion title="Pendientes" text={tareasPendientes} />
          </div>
        </section>

        <form onSubmit={agregarTarea} className="flex flex-col sm:flex-row gap-3 mb-10">
          <input
            type="text"
            name="tarea"
            placeholder="¿Qué tienes pendiente hoy?"
            className="flex-1 border-2 border-gray-200 p-3 rounded-xl focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all text-lg shadow-sm"
          />
          <button
            type="submit"
            className="px-6 py-3 font-bold rounded-xl bg-sky-500 text-white hover:bg-sky-600 active:scale-95 transition-all shadow-md hover:shadow-lg"
          >
            Agregar
          </button>
        </form>

        <div className="mb-10">
          <div className="flex flex-col sm:items-center sm:flex-row sm:justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-600">Tareas</h3>
            <div className="flex bg-gray-100 p-1 rounded-xl gap-1">
              {(['all', 'completed', 'pending'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFiltro(f)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filtro === f
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  {f === 'all' ? 'Todas' : f === 'completed' ? 'Completadas' : 'Pendientes'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 min-h-[100px]">
            {tareasFiltro.length > 0 ? (
              tareasFiltro.map((tarea) => (
                <TarjetaTarea
                  key={tarea.id}
                  id={tarea.id}
                  text={tarea.text}
                  completed={tarea.completed}
                  onCompleted={completarTarea}
                  onDelete={eliminarTarea}
                  onUncompleted={descompletarTarea}
                />
              ))
            ) : (
              <div className="text-center py-10 text-gray-400 italic">
                No hay tareas que mostrar
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default App
