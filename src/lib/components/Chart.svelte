<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import { Chart, type ChartConfiguration, registerables } from 'chart.js';
    
    // Registrar todos los componentes de Chart.js
    Chart.register(...registerables);
    
    // Props
    let { dogsVotes = 0, catsVotes = 0 } = $props<{ dogsVotes?: number, catsVotes?: number }>();

    
    
    let chart: Chart;
    let canvas: HTMLCanvasElement;
    
    onMount(() => {
        initChart();
    });
    
    onDestroy(() => {
        if (chart) {
            chart.destroy();
        }
    });
    
    // Efecto para actualizar el gráfico cuando cambian los votos
    $effect(() => {
        if (chart) {
            updateChart();
        }
    });
    
    function initChart() {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        const config: ChartConfiguration = {
            type: 'bar',
            data: {
                labels: ['Perros', 'Gatos'],
                datasets: [{
                    label: 'Votos',
                    data: [dogsVotes, catsVotes],
                    backgroundColor: [
                        'rgba(54, 162, 235, 0.8)',
                        'rgba(255, 99, 132, 0.8)'
                    ],
                    borderColor: [
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 99, 132, 1)'
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        borderWidth: 1
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0,
                            color: '#6B7280'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#6B7280',
                            font: {
                                size: 14,
                                weight: 'bold'
                            }
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeOutQuart'
                }
            }
        };
        
        chart = new Chart(ctx, config);
    }
    
    function updateChart() {
        if (chart) {
            chart.data.datasets[0].data = [dogsVotes, catsVotes];
            chart.update('active');
        }
    }
</script>

<div class="w-full h-full">
    <canvas bind:this={canvas} class="w-full h-full"></canvas>
</div>