interface ITarjetaTarea {
    id: string;
    text: string;
    completed: boolean;
    onCompleted: (id: string) => void;
    onDelete: (id: string) => void;
    onUncompleted: (id: string) => void;
}

export function TarjetaTarea({ id, text, completed, onCompleted, onUncompleted, onDelete }: ITarjetaTarea) {

    return (
        <div className={`flex items-center justify-between p-4 mb-3 bg-white border rounded-xl shadow-sm transition-all hover:shadow-md ${completed ? 'bg-gray-50 border-gray-200' : 'border-blue-50'}`}>
            <div className="flex items-center gap-4">
                <div className={`w-1.5 h-8 rounded-full transition-colors ${completed ? 'bg-gray-300' : 'bg-blue-500'}`} />
                <p className={`text-lg font-medium transition-all duration-300 ${completed ? 'text-gray-400 line-through italic' : 'text-gray-700'}`}>
                    {text}
                </p>
            </div>
            <div className="flex items-center gap-2">
                <button
                    onClick={() => completed ? onUncompleted(id) : onCompleted(id)}
                    className={`p-2 rounded-lg transition-colors text-xl ${completed ? 'hover:bg-orange-100' : 'hover:bg-green-100'}`}
                    title={completed ? "Marcar como pendiente" : "Completar tarea"}
                >
                    {completed ? '🔄' : '✅'}
                </button>
                <button
                    onClick={() => onDelete(id)}
                    className="p-2 rounded-lg hover:bg-red-100 transition-colors text-xl"
                    title="Eliminar tarea"
                >
                    🗑️
                </button>
            </div>
        </div>
    )
}