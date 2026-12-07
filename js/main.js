
const menuList = document.querySelector("#menuList");

function createCard(item) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <article class="card h-100">
                <div class="ratio ratio-4x3">
                    <img src="${item.image}" class="w-100 object-fit-cover" alt="${item.title}">
                </div>
                <div class="card-body d-flex flex-column">
                    <h3>${item.title}</h3>
                    <p>${item.category} | $${item.price.toFixed(2)}</p>
                    <p>${item.description}</p>
                    <div class="d-flex gap-2 mt-auto">
                        <a href="detail.html?id=${item.id}" class="btn-subtle theme-primary">Details</a>
                        <button type="button" class="btn-solid theme-primary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
                    </div>
                </div>
            </article>
        </div>
    `;
}

if (menuList) {
    menuList.innerHTML = items.map(createCard).join("");
}
