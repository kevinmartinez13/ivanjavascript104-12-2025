import { Gift } from "./clases.js";

let gifts = [
    new Gift(1, "Gift Card Amazon", 50, 10),
    new Gift(2, "Gift Card Steam", 25, 15)
];

function mostrarGifts() {
    const contenedor = document.getElementById("contenedor-gifts");
    contenedor.innerHTML = "";
    gifts.forEach(gift => {
        contenedor.innerHTML += `
            <div class="card p-2 mb-2">
                <strong>${gift.nombre}</strong> - $${gift.valor} - Stock: ${gift.stock}
            </div>
        `;
    });
}

mostrarGifts();
