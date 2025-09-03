document.addEventListener("DOMContentLoaded", () => {
  const recipesContainer = document.getElementById("recipes-container");
  const recipeDetails = document.getElementById("recipe-details");
  const paginationContainer = document.createElement("div");
  paginationContainer.className = "pagination";
  document.querySelector(".container").appendChild(paginationContainer);

  const RECIPES_PER_PAGE = 6;
  let currentPage = 1;
  let recipes = [];

  // Emoji mapping by keywords
  const emojiMap = {
    chicken: "🍗",
    mutton: "🍖",
    lamb: "🍖",
    paneer: "🧀",
    rice: "🍚",
    dosa: "🥞",
    idli: "🍥",
    samosa: "🥟",
    chole: "🥘",
    biryani: "🍛",
    curry: "🥘",
    sweet: "🍰",
    dessert: "🍮",
    default: "🍴"
  };

  fetch("recipes.json")
    .then(res => res.json())
    .then(data => {
      recipes = data;
      renderPage(currentPage);
      renderPagination();
    })
    .catch(err => console.error("Error loading recipes:", err));

  function getEmoji(name) {
    const lower = name.toLowerCase();
    for (const key in emojiMap) {
      if (lower.includes(key)) return emojiMap[key];
    }
    return emojiMap.default;
  }

  function renderPage(page) {
    recipesContainer.innerHTML = "";
    const start = (page - 1) * RECIPES_PER_PAGE;
    const end = start + RECIPES_PER_PAGE;
    const pageRecipes = recipes.slice(start, end);

    pageRecipes.forEach(recipe => {
      const card = document.createElement("div");
      card.className = "recipe-card";

      card.innerHTML = `
        <div class="recipe-image">
          <img src="${recipe.image}" alt="${recipe.name}" 
               style="width:100%; height:150px; object-fit:cover; border-radius:10px;">
        </div>
        <h2>${getEmoji(recipe.name)} ${recipe.name}</h2>
        <p>${recipe.description}</p>
      `;

      const button = document.createElement("button");
      button.textContent = "View Recipe 📖";
      button.className = "view-btn";
      button.addEventListener("click", () => showRecipeDetails(recipe));
      card.appendChild(button);

      recipesContainer.appendChild(card);
    });
  }

  function renderPagination() {
    paginationContainer.innerHTML = "";
    const totalPages = Math.ceil(recipes.length / RECIPES_PER_PAGE);

    const prevBtn = document.createElement("button");
    prevBtn.textContent = "⬅️ Prev";
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderPage(currentPage);
        renderPagination();
      }
    });
    paginationContainer.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.textContent = i;
      if (i === currentPage) btn.classList.add("active");
      btn.addEventListener("click", () => {
        currentPage = i;
        renderPage(currentPage);
        renderPagination();
      });
      paginationContainer.appendChild(btn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Next ➡️";
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage++;
        renderPage(currentPage);
        renderPagination();
      }
    });
    paginationContainer.appendChild(nextBtn);
  }

  function showRecipeDetails(recipe) {
    recipeDetails.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-content">
          <button class="close-btn" onclick="closeRecipeDetails()">×</button>
          <h2>${getEmoji(recipe.name)} ${recipe.name}</h2>
          <p><em>${recipe.description}</em></p>

          <h3>📝 Ingredients</h3>
          <ul>
            ${recipe.ingredients.map(i => `<li>✅ ${i}</li>`).join("")}
          </ul>

          <h3>👨‍🍳 Instructions</h3>
          <ol>
            ${recipe.instructions.map(step => `<li>👉 ${step}</li>`).join("")}
          </ol>

          <div class="recipe-meta">
            <p><strong>Prep Time:</strong> ${recipe.prepTime || "15mins"}</p>
            <p><strong>Cook Time:</strong> ${recipe.cookTime || "30mins"}</p>
            <p><strong>Servings:</strong> ${recipe.servings || "5mins"}</p>
          </div>
        </div>
      </div>
    `;
    recipeDetails.classList.add("recipe-details-visible");
  }
});

function closeRecipeDetails() {
  const recipeDetails = document.getElementById("recipe-details");
  recipeDetails.innerHTML = "";
  recipeDetails.classList.remove("recipe-details-visible");
}
