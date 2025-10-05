import type { Load } from "@sveltejs/kit";


export const load: Load = async ({ fetch, data }) => {

    const response = await fetch(`http://localhost:8080/api/getvotes`)
    const responseBody = await response.json()
    console.log("Datos recibidos del servidor:", responseBody);

    return {
        ...data,
        loadedAt: new Date().toISOString()
    }
    
};