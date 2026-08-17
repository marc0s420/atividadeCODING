const API_URL = "http://localhost:3000/api";


/* =====================================
   PRODUTOS
===================================== */

const products = [

    {
        id: 1,
        name: "Notebook",
        category: "Informática",
        description:
            "Notebook para estudos e trabalho.",
        price: 2999.90,
        icon: "💻"
    },

    {
        id: 2,
        name: "Smartphone",
        category: "Celulares",
        description:
            "Smartphone moderno para o dia a dia.",
        price: 1999.90,
        icon: "📱"
    },

    {
        id: 3,
        name: "Fone Bluetooth",
        category: "Eletrônicos",
        description:
            "Fone sem fio com alta qualidade.",
        price: 199.90,
        icon: "🎧"
    },

    {
        id: 4,
        name: "Teclado Mecânico",
        category: "Informática",
        description:
            "Teclado mecânico para produtividade.",
        price: 349.90,
        icon: "⌨️"
    }

];


/* =====================================
   FORMATAÇÃO
===================================== */

function formatPrice(value) {

    return value.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


/* =====================================
   DASHBOARD
===================================== */

const productsContainer =
    document.getElementById(
        "productsContainer"
    );

if (productsContainer) {

    productsContainer.innerHTML =
        products.map(product => `

            <article class="product-card">

                <div class="product-image">
                    ${product.icon}
                </div>

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>
                    ${product.name}
                </h3>

                <p>
                    ${product.description}
                </p>

                <strong class="product-price">
                    ${formatPrice(product.price)}
                </strong>

                <button
                    class="product-button"
                    onclick="openProduct(${product.id})"
                >
                    Ver produto
                </button>

            </article>

        `).join("");

}


/* =====================================
   PESQUISA
===================================== */

function searchProduct() {

    const input =
        document.getElementById(
            "searchInput"
        );

    if (!input) return;

    const value =
        input.value.trim();

    if (!value) return;

    window.location.href =
        `busca.html?q=${encodeURIComponent(value)}`;

}


function performSearch() {

    const input =
        document.getElementById(
            "searchPageInput"
        );

    const value =
        input.value.trim();

    window.location.href =
        `busca.html?q=${encodeURIComponent(value)}`;

}


/* =====================================
   RESULTADOS
===================================== */

const searchResults =
    document.getElementById(
        "searchResults"
    );

if (searchResults) {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const query =
        params.get("q") || "";

    const searchText =
        document.getElementById(
            "searchText"
        );

    if (searchText) {

        searchText.textContent =
            query
                ? `Resultados para "${query}"`
                : "Todos os produtos";

    }

    const filtered =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(
                    query.toLowerCase()
                )

        );

    searchResults.innerHTML =
        filtered.length

            ? filtered.map(product => `

                <article class="product-card">

                    <div class="product-image">
                        ${product.icon}
                    </div>

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        ${product.description}
                    </p>

                    <strong class="product-price">
                        ${formatPrice(product.price)}
                    </strong>

                    <button
                        class="product-button"
                        onclick="openProduct(${product.id})"
                    >
                        Ver produto
                    </button>

                </article>

            `).join("")

            : `<p>Nenhum produto encontrado.</p>`;

}


/* =====================================
   PRODUTO
===================================== */

function openProduct(id) {

    window.location.href =
        `produto.html?id=${id}`;

}


const productDetails =
    document.getElementById(
        "productDetails"
    );

if (productDetails) {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const id =
        Number(params.get("id"));

    const product =
        products.find(
            item => item.id === id
        );

    if (product) {

        productDetails.innerHTML = `

            <div class="product-detail-image">
                ${product.icon}
            </div>

            <div class="product-detail-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h1>
                    ${product.name}
                </h1>

                <p>
                    ${product.description}
                </p>

                <strong class="detail-price">
                    ${formatPrice(product.price)}
                </strong>

                <div class="delivery-box">

                    ✓ Entrega disponível
                    para seu endereço

                </div>

                <p>
                    Frete estimado:
                    <strong>R$ 19,90</strong>
                </p>

                <div class="delivery-options">

                    <label>
                        <input
                            type="radio"
                            name="delivery"
                            checked
                        >

                        Entrega padrão —
                        5 a 8 dias

                    </label>

                    <label>
                        <input
                            type="radio"
                            name="delivery"
                        >

                        Entrega expressa —
                        1 a 3 dias

                    </label>

                </div>

                <button
                    class="primary-button"
                    onclick="addToCart(${product.id})"
                >
                    Adicionar ao carrinho
                </button>

            </div>

        `;

    }

}


/* =====================================
   CARRINHO
===================================== */

function addToCart(id) {

    const product =
        products.find(
            item => item.id === id
        );

    if (!product) return;

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(
        "Produto adicionado ao carrinho!"
    );

    window.location.href =
        "carrinho.html";

}


function goToCheckout() {

    window.location.href =
        "checkout.html";

}


/* =====================================
   PAGAMENTO
===================================== */

function selectPayment(method) {

    const card =
        document.getElementById(
            "cardPayment"
        );

    const pix =
        document.getElementById(
            "pixPayment"
        );

    const wallet =
        document.getElementById(
            "walletPayment"
        );

    card.classList.add("hidden");
    pix.classList.add("hidden");
    wallet.classList.add("hidden");

    if (method === "card") {

        card.classList.remove("hidden");

    }

    if (method === "pix") {

        pix.classList.remove("hidden");

    }

    if (method === "wallet") {

        wallet.classList.remove("hidden");

    }

}


function finishOrder() {

    alert(
        "Pedido criado com sucesso!"
    );

    window.location.href =
        "pedidos.html";

}


/* =====================================
   LOGIN
===================================== */

const loginForm =
    document.getElementById(
        "loginForm"
    );

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const email =
                document.getElementById(
                    "email"
                ).value;

            localStorage.setItem(
                "user",
                JSON.stringify({
                    email: email
                })
            );

            window.location.href =
                "index.html";

        }
    );

}


/* =====================================
   CADASTRO
===================================== */

const registerForm =
    document.getElementById(
        "registerForm"
    );

if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
                document.getElementById(
                    "name"
                ).value;

            const email =
                document.getElementById(
                    "registerEmail"
                ).value;

            const interests =
                [...document.querySelectorAll(
                    ".interests input:checked"
                )].map(
                    item => item.value
                );

            localStorage.setItem(
                "user",
                JSON.stringify({
                    name,
                    email,
                    interests
                })
            );

            alert(
                "Cadastro realizado!"
            );

            window.location.href =
                "index.html";

        }
    );

}