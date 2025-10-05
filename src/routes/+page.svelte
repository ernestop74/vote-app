<script lang="ts">
    import { enhance } from '$app/forms';
    import { page } from '$app/stores';
    import type { PageData } from './$types';
    import Chart from '$lib/components/Chart.svelte';
    
    let { data } = $props<{ data: PageData }>();
    
    // Estado reactivo automático
    const dogsVotes = $derived(data.votes.dogs || data.votes.find((v: any) => v.name === 'dogs')?.value || 0);
    const catsVotes = $derived(data.votes.cats || data.votes.find((v: any) => v.name === 'cats')?.value || 0);
    
    // Loading state automático
    const isSubmitting = $derived($page.form?.submitting)
</script>

<div class="max-w-[800px] mx-auto p-5 bg-[#f5f5f5]">
	<h1 class="text-[#2c3e50] text-center font-bold text-4xl mb-8">¿Qué prefieres? ¡Vota ahora!</h1>

	<!-- <div class="flex flex-col md:flex-row justify-around items-center mb-10 gap-6"> -->
    <div class="flex flex-col md:flex-row justify-between mb-10">
        <div class="bg-white rounded-xl p-5 w-full transition-transform duration-300 ease-in-out hover:translate-y-1.5 text-center shadow-[0_4px_6px_0_rgba(0,0,0,0.1)]" id="dogs-card">
		<!-- <div class="bg-white rounded-xl p-6 w-full md:w-[45%] transition-transform duration-300 ease-in-out hover:-translate-y-2 text-center shadow-lg"> -->
			<img src="/cachorro.jpg" alt="Perro" class="w-full aspect-video object-cover rounded-lg mb-4">
			<h2 class="text-2xl font-bold mb-3">Perros</h2>
			<p class="text-gray-600 mb-4">Los perros son conocidos por su lealtad y compañerismo.</p>
			<div class="text-2xl font-bold my-4">{dogsVotes} {dogsVotes === 1 ? 'voto' : 'votos'}</div>
            <form 
                method="POST" 
                action="?/vote"
                use:enhance={() => {
                    return async ({ result }) => {
                        if (result.type === 'success') {
                            console.log('Voto exitoso')
                        }
                    }
                }}
            >
                <input type="hidden" name="option" value="dogs" />
                <button 
                    type="submit"
                    class="bg-[#3498db] hover:bg-[#2980b9] text-white cursor-pointer rounded-lg py-3 px-6 border-none transition-colors duration-300 w-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? '⌛ Votando...' : '🐶 Votar por Perros'}
                </button>
            </form>
		</div>

		<!-- <div class="bg-white rounded-xl p-6 w-full md:w-[45%] transition-transform duration-300 ease-in-out hover:-translate-y-2 text-center shadow-lg"> -->
        <div class="bg-white rounded-xl p-5 w-full transition-transform duration-300 ease-in-out hover:translate-y-1.5 text-center shadow-[0_4px_6px_0_rgba(0,0,0,0.1)]" id="cats-card">
			<img src="/gato.jpeg" alt="Gato" class="w-full aspect-video object-cover rounded-lg mb-4">
			<h2 class="text-2xl font-bold mb-3">Gatos</h2>
			<p class="text-gray-600 mb-4">Los gatos son elegantes, independientes y juguetones.</p>
			<div class="text-2xl font-bold my-4">{catsVotes} {catsVotes === 1 ? 'voto' : 'votos'}</div>
            <form 
                method="POST" 
                action="?/vote"
                use:enhance={() => {
                    return async ({ result }) => {
                        if (result.type === 'success') {
                            console.log('Voto exitoso')
                        }
                    }
                }}            
            >
                <input type="hidden" name="option" value="cats" />
                <button
                    type="submit"
                    class="bg-[#3498db] hover:bg-[#2980b9] text-white cursor-pointer rounded-lg py-3 px-6 border-none transition-colors duration-300 w-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? '⌛ Votando...' : '🐱 Votar por Gatos'}
                </button>
            </form>
		</div>
	</div>

	<div class="bg-white rounded-xl p-6 shadow-lg">
		<h2 class="text-2xl font-bold mb-4">📊 Resultados en tiempo real</h2>
        <div id="chart-container" class="h-[350px] mt-5">
            <h3 class="text-lg sm:text-xl font-semibold text-gray-800 mb-4 text-center">
                Distribución de Votos
            </h3>
            <div class="h-64 sm:h-80 w-full">
                <Chart {dogsVotes} {catsVotes} />
            </div>
        </div>
	</div>

<!-- 	<div class="text-center my-5 text-gray-500 italic">Cargando...</div>-->

    <div id="loading" class="text-center my-5 text-[#7f8c8d] italic hidden">Cargando...</div>

    {#if $page.form?.success}
        <div class="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center animate-pulse">
            ✅ ¡Voto registrado! Los resultados se actualizaron.
        </div>
    {:else}
        <div id="error" class=" text-center my-5 text-[#e74c3c] animate-pulse">{$page.form?.error}</div>
    {/if}    
    
	<footer class="text-center text-white text-sm mt-10 py-3 bg-[#2c3e50] rounded-lg">
		&copy; 2025
	</footer>
</div>