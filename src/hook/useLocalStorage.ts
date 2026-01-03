import { useState } from "react";


export function useLocalStorage<T>(name: string, initialValue: T) {

    const [dataLocalStorage, setDataLocalStorage] = useState<T>(() => {
        const item = localStorage.getItem(name);
        return item ? JSON.parse(item) : initialValue
    });


    function guardarData(value: T) {
        localStorage.setItem(name, JSON.stringify(value));
        setDataLocalStorage(value);
    }

    return [dataLocalStorage, guardarData] as const;
}