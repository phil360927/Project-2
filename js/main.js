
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

//  dark mode.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});

const savedIds = [];
const savedCount = document.querySelector("#savedCount");

// save button
if (menuList) {
    menuList.addEventListener("click", event => {
        const btn = event.target.closest(".save-btn");
        if (!btn) return;

        const id = Number(btn.dataset.id);
        const isSaved = btn.classList.toggle("is-saved");
        btn.textContent = isSaved ? "Saved" : "Save";
        btn.setAttribute("aria-pressed", isSaved);

        if (isSaved) {
            savedIds.push(id);
        } else {
            savedIds.splice(savedIds.indexOf(id), 1);
        }

        savedCount.textContent = savedIds.length;
    });
}