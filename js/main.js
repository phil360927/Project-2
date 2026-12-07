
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
                        <a href="detail.html#item-${item.id}" class="btn-subtle theme-primary">Details</a>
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


const detailList = document.querySelector("#detailList");

// Display menu item 
function itemDetails(item) {
    return `
        <section id="item-${item.id}" class="mb-4">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <p>Price: $${item.price}</p>
            <p>Serving Size: ${item.size}</p>
        </section>
    `;
}

if (detailList) {
    detailList.innerHTML = items.map(itemDetails).join("");
}

const readBtn = document.querySelector("#readBtn");
const moreText = document.querySelector("#moreText");


if (readBtn) {
    readBtn.addEventListener("click", () => {
        const isHidden = moreText.classList.toggle("d-none");
        readBtn.textContent = isHidden ? "Read more" : "Show less";
        readBtn.setAttribute("aria-expanded", !isHidden);
    });
}

const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");



if (message) {
    message.addEventListener("input", () => {
        charCount.textContent = message.value.length + " / 500 characters";
    });
}

const contactForm = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");

// confirmation after form submission.
if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();
        confirmBox.textContent = "Thank you! Your form has been completed.";
        contactForm.reset();
        charCount.textContent = "0 / 500 characters";
    });
}