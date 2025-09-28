document.addEventListener("DOMContentLoaded", function() {
    const catalogGrid = document.getElementById("catalog-grid");
    const vehicleCount = document.getElementById("vehicle-count");
    const tipoFilter = document.getElementById("tipo");
    const precoFilter = document.getElementById("preco");
    const condicaoFilter = document.getElementById("condicao");
    const limparFiltros = document.getElementById("limpar-filtros");
    const searchInput = document.querySelector('.search-input');
    const searchButton = document.querySelector('.search-button');

    // Dados completos de veículos
    const allVehicles = [
        {
            id: 1,
            type: "carro",
            name: "Carro Esportivo Vermelho",
            description: "Um carro esportivo de alta performance, ideal para quem busca adrenalina e estilo.",
            price: "R$ 150.000,00",
            priceValue: 150000,
            image: "assets/carro-sportivo.jpeg",
            details: "Marca: Ferrari, Ano: 2023, Cor: Vermelho, Motor: 2.0 Turbo, KM: 10.000",
            condition: "usado"
        },
        {
            id: 2,
            type: "moto",
            name: "Moto Custom Clássica",
            description: "Moto custom com design clássico e motor potente, perfeita para a estrada.",
            price: "R$ 45.000,00",
            priceValue: 45000,
            image: "assets/moto.jpeg",
            details: "Marca: Harley Davidson, Ano: 2022, Cor: Preto, Motor: 800cc, KM: 5.000",
            condition: "usado"
        },
        {
            id: 3,
            type: "carro",
            name: "SUV Familiar",
            description: "SUV espaçoso e confortável, ideal para a família e viagens longas.",
            price: "R$ 90.000,00",
            priceValue: 90000,
            image: "assets/carro.jpeg",
            details: "Marca: Toyota, Ano: 2021, Cor: Prata, Motor: 1.8, KM: 30.000",
            condition: "usado"
        },
        {
            id: 4,
            type: "moto",
            name: "Moto Naked Urbana",
            description: "Agilidade e estilo para o dia a dia na cidade, com design moderno.",
            price: "R$ 30.000,00",
            priceValue: 30000,
            image: "assets/moto.jpg",
            details: "Marca: BMW, Ano: 2023, Cor: Azul, Motor: 300cc, KM: 2.000",
            condition: "novo"
        },
        {
            id: 5,
            type: "carro",
            name: "Sedan Executivo",
            description: "Elegância e performance para o executivo moderno, com interior luxuoso.",
            price: "R$ 120.000,00",
            priceValue: 120000,
            image: "assets/sedan_executivo.jpg",
            details: "Marca: Mercedes-Benz, Ano: 2022, Cor: Preto, Motor: 2.0, KM: 15.000",
            condition: "usado"
        },
        {
            id: 6,
            type: "moto",
            name: "Scooter Elétrica",
            description: "Mobilidade sustentável e econômica para a cidade, sem abrir mão do conforto.",
            price: "R$ 18.000,00",
            priceValue: 18000,
            image: "assets/scooter_eletrica.jpg",
            details: "Marca: NIU, Ano: 2024, Cor: Branco, Motor: Elétrico, KM: 500",
            condition: "novo"
        },
        {
            id: 7,
            type: "carro",
            name: "Hatchback Econômico",
            description: "Perfeito para o dia a dia, econômico e confiável.",
            price: "R$ 65.000,00",
            priceValue: 65000,
            image: "assets/carro_esportivo.jpg",
            details: "Marca: Volkswagen, Ano: 2023, Cor: Branco, Motor: 1.0, KM: 8.000",
            condition: "usado"
        },
        {
            id: 8,
            type: "moto",
            name: "Moto Trail Adventure",
            description: "Para aventuras off-road e viagens longas, robusta e versátil.",
            price: "R$ 55.000,00",
            priceValue: 55000,
            image: "assets/moto_custom.jpg",
            details: "Marca: Honda, Ano: 2022, Cor: Laranja, Motor: 650cc, KM: 12.000",
            condition: "usado"
        },
        {
            id: 9,
            type: "carro",
            name: "Pickup Robusta",
            description: "Força e resistência para trabalho e lazer, com tração 4x4.",
            price: "R$ 180.000,00",
            priceValue: 180000,
            image: "assets/suv_familiar.jpg",
            details: "Marca: Ford, Ano: 2024, Cor: Cinza, Motor: 3.2 Diesel, KM: 0",
            condition: "novo"
        },
        {
            id: 10,
            type: "moto",
            name: "Moto Esportiva",
            description: "Velocidade e performance máxima para os amantes da adrenalina.",
            price: "R$ 75.000,00",
            priceValue: 75000,
            image: "assets/moto_naked.jpg",
            details: "Marca: Yamaha, Ano: 2023, Cor: Azul, Motor: 1000cc, KM: 3.000",
            condition: "usado"
        }
    ];

    let filteredVehicles = [...allVehicles];

    function renderVehicles(vehicles) {
        catalogGrid.innerHTML = "";
        
        if (vehicles.length === 0) {
            catalogGrid.innerHTML = "<p class='no-results'>Nenhum veículo encontrado com os filtros selecionados.</p>";
            vehicleCount.textContent = "0 veículos encontrados";
            return;
        }

        vehicles.forEach(vehicle => {
            const vehicleCard = document.createElement("div");
            vehicleCard.classList.add("vehicle-card");
            vehicleCard.innerHTML = `
                <img src="${vehicle.image}" alt="${vehicle.name}">
                <div class="vehicle-card-content">
                    <h4>${vehicle.name}</h4>
                    <p>${vehicle.description}</p>
                    <p class="condition">${vehicle.condition === 'novo' ? 'Novo' : 'Usado'}</p>
                    <p class="price">${vehicle.price}</p>
                    <a href="https://wa.me/62994613564?text=Olá! Tenho interesse no veículo ${vehicle.name} (${vehicle.details}  ). Poderíamos negociar?" target="_blank" class="btn-negotiate">Negociar?</a>
                </div>
            `;
            catalogGrid.appendChild(vehicleCard);
        });

        vehicleCount.textContent = `${vehicles.length} veículo${vehicles.length !== 1 ? 's' : ''} encontrado${vehicles.length !== 1 ? 's' : ''}`;
    }

    function applyFilters() {
        const tipoValue = tipoFilter.value;
        const precoValue = precoFilter.value;
        const condicaoValue = condicaoFilter.value;

        filteredVehicles = allVehicles.filter(vehicle => {
            let matches = true;

            if (tipoValue && vehicle.type !== tipoValue) {
                matches = false;
            }

            if (precoValue) {
                if (precoValue === "200000" && vehicle.priceValue <= 150000) {
                    matches = false;
                } else if (precoValue !== "200000" && vehicle.priceValue > parseInt(precoValue)) {
                    matches = false;
                }
            }

            if (condicaoValue && vehicle.condition !== condicaoValue) {
                matches = false;
            }

            return matches;
        });

        renderVehicles(filteredVehicles);
    }

    function clearFilters() {
        tipoFilter.value = "";
        precoFilter.value = "";
        condicaoFilter.value = "";
        filteredVehicles = [...allVehicles];
        renderVehicles(filteredVehicles);
    }

    // Função de pesquisa
    function searchVehicles() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            filteredVehicles = [...allVehicles];
        } else {
            filteredVehicles = allVehicles.filter(vehicle => {
                return (
                    vehicle.name.toLowerCase().includes(searchTerm) ||
                    vehicle.description.toLowerCase().includes(searchTerm) ||
                    vehicle.details.toLowerCase().includes(searchTerm) ||
                    vehicle.type.toLowerCase().includes(searchTerm) ||
                    vehicle.condition.toLowerCase().includes(searchTerm)
                );
            });
        }
        
        renderVehicles(filteredVehicles);
    }

    // Event listeners
    tipoFilter.addEventListener("change", applyFilters);
    precoFilter.addEventListener("change", applyFilters);
    condicaoFilter.addEventListener("change", applyFilters);
    limparFiltros.addEventListener("click", clearFilters);

    // Event listeners para pesquisa
    if (searchButton) {
        searchButton.addEventListener('click', searchVehicles);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchVehicles();
            }
        });
    }

    // Menu responsivo
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const searchIcon = document.getElementById('search-icon');
    const searchContainer = document.getElementById('search-container');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
    }

    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            searchContainer.classList.toggle('active');
        });
    }

    // Carregar todos os veículos inicialmente
    renderVehicles(filteredVehicles);
});
