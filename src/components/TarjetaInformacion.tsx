interface ITarjetaInformacion {
    title: string;
    text: string;
}


export function TarjetaInformacion({ title, text }: ITarjetaInformacion) {
    return (
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">{title}</h3>
            <p className="text-lg font-semibold text-gray-800">{text}</p>
        </div>
    )
}