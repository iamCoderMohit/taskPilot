import { useMemo } from "react";

export function useSearch(data: any, query: string){
    return useMemo(() => {
        if(!query) return data.flat();
        
        const flatTasks = data.flat()
        return flatTasks.filter((task: any) => 
            task.title.toLowerCase().includes(query.toLowerCase())
        )
    }, [data, query])
}