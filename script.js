document.addEventListener("DOMContentLoaded", function() {
    const vehicleGrid = document.querySelector(".vehicle-grid");

    // Dados de exemplo de veículos
    const vehicles = [
        {
            id: 1,
            type: "carro",
            name: "Carro Esportivo Vermelho",
            description: "Um carro esportivo de alta performance, ideal para quem busca adrenalina e estilo.",
            price: "R$ 150.000,00",
            image: "assets/carro-sportivo.jpeg",
            details: "Marca: XYZ, Ano: 2023, Cor: Vermelho, Motor: 2.0 Turbo, KM: 10.000"
        },
        {
            id: 2,
            type: "moto",
            name: "Moto Custom Clássica",
            description: "Moto custom com design clássico e motor potente, perfeita para a estrada.",
            price: "R$ 45.000,00",
            image: "assets/moto.jpeg",
            details: "Marca: ABC, Ano: 2022, Cor: Preto, Motor: 800cc, KM: 5.000"
        },
        {
            id: 3,
            type: "carro",
            name: "SUV Familiar",
            description: "SUV espaçoso e confortável, ideal para a família e viagens longas.",
            price: "R$ 90.000,00",
            image: "assets/carro.jpeg",
            details: "Marca: DEF, Ano: 2021, Cor: Prata, Motor: 1.8, KM: 30.000"
        },
        {
            id: 4,
            type: "moto",
            name: "Moto Naked Urbana",
            description: "Agilidade e estilo para o dia a dia na cidade, com design moderno.",
            price: "R$ 30.000,00",
            image: "assets/moto_naked.jpg",
            details: "Marca: GHI, Ano: 2023, Cor: Azul, Motor: 300cc, KM: 2.000"
        },
        {
            id: 5,
            type: "carro",
            name: "Sedan Executivo",
            description: "Elegância e performance para o executivo moderno, com interior luxuoso.",
            price: "R$ 120.000,00",
            image: "assets/sedan_executivo.jpg",
            details: "Marca: JKL, Ano: 2022, Cor: Preto, Motor: 2.0, KM: 15.000"
        },
        {
            id: 6,
            type: "moto",
            name: "Scooter Elétrica",
            description: "Mobilidade sustentável e econômica para a cidade, sem abrir mão do conforto.",
            price: "R$ 18.000,00",
            image: "assets/scooter_eletrica.jpg",
            details: "Marca: MNO, Ano: 2024, Cor: Branco, Motor: Elétrico, KM: 500"
        }
    ];

    function loadVehicles() {
        vehicleGrid.innerHTML = ""; // Limpa o grid antes de adicionar
        vehicles.forEach(vehicle => {
            const vehicleCard = document.createElement("div");
            vehicleCard.classList.add("vehicle-card");
            vehicleCard.innerHTML = `
                <img src="${vehicle.image}" alt="${vehicle.name}">
                <div class="vehicle-card-content">
                    <h4>${vehicle.name}</h4>
                    <p>${vehicle.description}</p>
                    <p class="price">${vehicle.price}</p>
                    <a href="https://wa.me/62994613564?text=Olá! Tenho interesse no veículo ${vehicle.name} (${vehicle.details} ). Poderíamos negociar?" target="_blank" class="btn-negotiate">Negociar?</a>
                </div>
            `;
            vehicleGrid.appendChild(vehicleCard);
        });
    }

    loadVehicles();
});
// Menu responsivo
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
    });
}
