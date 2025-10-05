import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ depends }) => {
    depends('app:votes'); // Para revalidación
    
    try {
        const response = await fetch('http://localhost:8080/api/getvotes');
        const votes = await response.json();
        
        return { 
            votes, // Enviamos los votos directamente
            lastUpdated: new Date().toISOString()
        };
    } catch (error) {
        return {
            votes: { dogs: 0, cats: 0 },
            lastUpdated: new Date().toISOString()
        };
    }
};

export const actions: Actions = {
    vote: async ({ request }) => {
        const formData = await request.formData();
        const option = formData.get('option') as string;
        
        try {
            await fetch(`http://localhost:8080/api/${option}`, {
                method: 'POST'
            });
            
            return { success: true };
        } catch (error) {
            return { 
                success: false, 
                error: 'Error al votar' 
            };
        }
    }
} satisfies Actions;