const assistantMessages = document.getElementById("assistant-messages");
const assistantInput = document.getElementById("assistant-input");

function formatStorePrice(product) {
  return `₦${(product.price * 500).toLocaleString()}`;
}

function getAssistantBudget(query) {
  const normalized = query.toLowerCase();
  const ngnMatch = normalized.match(/(?:₦|ngn\s*)(\d+(?:\.\d+)?)(k)?/i);
  const dollarMatch = normalized.match(/\$(\d+(?:\.\d+)?)/);

  if (ngnMatch) {
    const rawAmount = Number(ngnMatch[1]) * (ngnMatch[2] ? 1000 : 1);
    return {
      currency: "NGN",
      raw: rawAmount,
      limit: Math.max(80, Math.round(rawAmount / 500)),
    };
  }

  if (dollarMatch) {
    return {
      currency: "USD",
      raw: Number(dollarMatch[1]),
      limit: Number(dollarMatch[1]),
    };
  }

  return null;
}

function scoreAssistantProduct(product, query, budget) {
  const normalized = query.toLowerCase();
  let score = 0;

  if (normalized.includes("dress") && !["Shoes", "Bags"].includes(product.category)) {
    score += 4;
  }

  if (normalized.includes("shoe") && product.category === "Shoes") {
    score += 6;
  }

  if (normalized.includes("bag") && product.category === "Bags") {
    score += 6;
  }

  const keywordMap = {
    wedding: ["Wedding", "Aso-Oke", "Premium", "Luxe", "Gala"],
    party: ["Gala", "Luxe", "Trending", "Afro-Fusion"],
    brunch: ["Ankara", "Best Seller", "New"],
    vacation: ["Adire", "Summer", "Afro-Fusion"],
    casual: ["Ankara", "Summer", "Classic"],
    office: ["Classic", "Ankara", "Adire"],
    heels: ["Shoes"],
    clutch: ["Bags", "Gala"],
  };

  Object.entries(keywordMap).forEach(([keyword, matches]) => {
    if (normalized.includes(keyword)) {
      if (matches.includes(product.category)) score += 4;
      if (matches.includes(product.tag)) score += 3;
    }
  });

  if (normalized.includes(product.category.toLowerCase())) score += 5;
  if (normalized.includes(product.tag.toLowerCase())) score += 3;

  if (budget) {
    if (product.price <= budget.limit) score += 5;
    score += Math.max(0, 3 - Math.abs(product.price - budget.limit) / 20);
  }

  return score;
}

function getAssistantRecommendations(query) {
  const budget = getAssistantBudget(query);
  const normalized = query.toLowerCase();

  let pool = products;
  if (normalized.includes("dress") || normalized.includes("wedding")) {
    pool = products.filter((product) => !["Shoes", "Bags"].includes(product.category));
  }

  if (normalized.includes("shoe")) {
    pool = products.filter((product) => product.category === "Shoes");
  }

  if (normalized.includes("bag")) {
    pool = products.filter((product) => product.category === "Bags");
  }

  const scored = pool
    .map((product) => ({
      product,
      score: scoreAssistantProduct(product, normalized, budget),
    }))
    .sort((a, b) => b.score - a.score || a.product.price - b.product.price);

  let matches = scored;
  let note = "";

  if (budget) {
    const withinBudget = scored.filter((item) => item.product.price <= budget.limit);
    if (withinBudget.length) {
      matches = withinBudget;
    } else {
      note = "I could not find an exact match inside that budget, so here are the closest options.";
    }
  }

  return {
    budget,
    note,
    items: matches.slice(0, 3).map((item) => item.product),
  };
}

function appendAssistantBubble(role, content) {
  if (!assistantMessages) return;

  const bubble = document.createElement("div");
  bubble.className = `assistant-bubble ${role}`;
  bubble.innerHTML = content;
  assistantMessages.appendChild(bubble);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function buildAssistantProductCards(items) {
  return items
    .map(
      (product) => `
        <div class="assistant-product-card">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <strong>${product.name}</strong>
            <p>${product.category} • ${product.tag}</p>
            <span>${formatStorePrice(product)}</span>
          </div>
          <div class="assistant-product-actions">
            <button type="button" class="btn btn-secondary" onclick="openProductDetail(${product.id})">View</button>
            <button type="button" class="btn btn-primary" onclick="addToCart(${product.id})">Add</button>
          </div>
        </div>
      `,
    )
    .join("");
}

function handleAssistantQuery(query) {
  const trimmed = query.trim();
  if (!trimmed) return;

  appendAssistantBubble("user", `<p>${trimmed}</p>`);

  const result = getAssistantRecommendations(trimmed);
  const intro = result.budget
    ? `<p>Here are smart picks based on your request${result.budget.currency === "NGN" ? ` and a budget around ₦${result.budget.raw.toLocaleString()}` : ""}.</p>`
    : "<p>Here are strong matches based on what you described.</p>";
  const note = result.note ? `<p>${result.note}</p>` : "";

  appendAssistantBubble(
    "assistant",
    `${intro}${note}<div class="assistant-product-list">${buildAssistantProductCards(result.items)}</div>`,
  );
}

function handleAssistantSubmit(event) {
  event.preventDefault();
  const query = assistantInput?.value || "";
  if (!query.trim()) return;
  handleAssistantQuery(query);
  assistantInput.value = "";
}

function useAssistantPrompt(prompt) {
  handleAssistantQuery(prompt);
}
