// --- Funções de Simulação e Helpers (Sem alteração) ---
function simulateSearch() {
    const input = document.getElementById('searchInput');
    if (input.value.trim() === "") {
        alert("Por favor, digite algo para pesquisar.");
    } else {
        alert(`Buscando experiências em ${input.value}\n\nFuncionalidade de backend simulada.`);
        input.value = '';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
    
    // CHAMADA PRINCIPAL: Carrega os dados do arquivo JSON
    loadEventsFromJson();
});

function scrollSlider(direction) {
    const slider = document.getElementById('eventSlider');
    const scrollAmount = 420; 
    
    if (direction === 1) {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
}

// --- Lógica Dinâmica do JSON ---

function loadEventsFromJson() {
    // Busca o arquivo JSON local
    fetch('events.json')
        .then(response => response.json())
        .then(data => {
            // Insere os eventos em destaque no slider
            renderEvents(data.featuredEvents, 'eventSlider');
            // Insere os eventos de exploração na grade
            renderEvents(data.exploreEvents, 'exploreEventsGrid');
        })
        .catch(error => {
            console.error('Erro ao carregar eventos do JSON:', error);
            // Poderia adicionar uma mensagem de erro no HTML aqui
        });
}

// Função para gerar o HTML dos cards dinamicamente
function renderEvents(events, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    events.forEach(event => {
        const cardHtml = `
            <div class="event-card-highlight">
                <img src="${event.imageSrc}" alt="${event.title}">
                <div class="card-info-overlay">
                    <h3>${event.title}</h3>
                    <p>${event.subtitle}</p>
                    <span>${event.dateLocation}</span>
                </div>
            </div>
        `;
        // Adiciona o HTML do novo card ao contêiner
        container.insertAdjacentHTML('beforeend', cardHtml);
    });
}
