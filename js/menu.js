const menuData = {
  veg: [
    {
      name: 'Pizza', icon: '🍕', items: [
        ['Veggie Paradise Pizza', 'Loaded with fresh garden vegetables on a crisp hand-tossed base'],
        ['Margherita Pizza', 'Classic tomato sauce, mozzarella, and fresh basil — timeless and perfect'],
        ['Cottage Cheese Pizza', 'Creamy paneer chunks with herbs and a golden cheesy crust'],
        ['Paneer BBQ Pizza', 'Smoky BBQ sauce with soft paneer and bell peppers']
      ]
    },
    {
      name: 'Starter Veg', icon: '🥗', items: [
        ['Paneer Tikka', 'Marinated cottage cheese cubes grilled to charred perfection'],
        ['Veg Crispy', 'Battered mixed vegetables fried to a satisfying crunch'],
        ['Corn Cheese Balls', 'Creamy corn-and-cheese centres with a golden exterior'],
        ['Veg Manchurian', 'Spiced vegetable dumplings in a tangy, umami-rich sauce'],
        ['Paneer Chilli Dry', 'Stir-fried paneer with capsicum, soy, and chilli'],
        ['Spring Rolls (Veg)', 'Crispy rolls filled with shredded vegetables and glass noodles'],
        ['Mushroom Stir Fry', 'Sautéed mushrooms tossed in garlic, pepper, and soy'],
        ['Gobi 65', 'Crispy cauliflower florets in a spiced South-Indian-style dry sauce']
      ]
    },
    {
      name: 'Dal', icon: '🫕', items: [
        ['Dal Tadka', 'Yellow lentils tempered with cumin, garlic, and dried red chilli'],
        ['Dal Makhani', 'Slow-cooked black lentils in a buttery, cream-rich sauce'],
        ['Dal Fry', 'Simple, hearty lentils seasoned with onion-tomato masala']
      ]
    },
    {
      name: 'Indian Main Course (Veg)', icon: '🍛', items: [
        ['Paneer Butter Masala', 'Cottage cheese in a silky, mildly spiced tomato-cream gravy'],
        ['Paneer Masala', 'Paneer in a bold, rustic onion-tomato masala'],
        ['Mix Veg Curry', 'Seasonal vegetables in a richly spiced Indian curry base'],
        ['Aloo Jeera', 'Baby potatoes tossed in cumin, coriander, and green chilli'],
        ['Palak Paneer', 'Fresh spinach puree with soft paneer cubes'],
        ['Shahi Paneer', 'Paneer in a regal cashew-and-cream korma-style gravy'],
        ['Matar Paneer', 'Green peas and paneer in a tangy, spiced tomato sauce'],
        ['Veg Kofta', 'Soft fried vegetable balls in a luscious golden gravy'],
        ['Chana Masala', 'Robust chickpeas slow-cooked in Punjabi-style spiced masala'],
        ['Mushroom Masala', 'Button mushrooms in a thick, fragrant masala curry']
      ]
    },
    {
      name: 'Chinese Main Course (Veg)', icon: '🍜', items: [
        ['Veg Hakka Noodles', 'Stir-fried noodles with crisp vegetables in Indo-Chinese seasoning'],
        ['Veg Fried Rice', 'Wok-tossed rice with mixed vegetables, soy, and sesame'],
        ['Veg Chowmein', 'Thin noodles sautéed with vegetables in a savoury, smoky sauce'],
        ['Veg Manchurian Gravy', 'Spiced vegetable balls in a dark, tangy Manchurian sauce'],
        ['Veg Chilli Garlic Noodles', 'Heat-forward noodles with garlic and chilli for bold palates'],
        ['Veg Fried Momos', 'Pan-fried stuffed dumplings with a slightly crisp exterior'],
        ['Vegetable Clear Soup', 'Light, comforting broth with thin-sliced vegetables']
      ]
    },
    {
      name: 'Indian Rice (Veg)', icon: '🍚', items: [
        ['Veg Pulao', 'Fragrant basmati cooked with seasonal vegetables and whole spices'],
        ['Jeera Rice', 'Simple, buttery cumin rice — the perfect companion to any curry'],
        ['Curd Rice', 'Cooling yoghurt rice with a mustard-curry leaf tempering']
      ]
    },
    {
      name: 'Rolls & Wraps (Veg)', icon: '🌮', items: [
        ['Paneer Roll', 'Spiced paneer filling wrapped in a soft, flaky paratha roll'],
        ['Veg Roll', 'Mixed vegetable and sauce filling in a paratha wrap'],
        ['Spring Roll (Veg)', 'Crispy cylindrical roll with a savoury vegetable interior']
      ]
    },
    {
      name: 'Burgers (Veg)', icon: '🍔', items: [
        ['Veg Burger', 'Crispy vegetable patty with lettuce, cheese, and house sauce in a toasted bun']
      ]
    },
    {
      name: 'Salads', icon: '🥗', items: [
        ['Garden Fresh Salad', 'Sliced cucumbers, tomatoes, onions, and lemon dressing'],
        ['Paneer Salad', 'Cubed fresh paneer over greens with a mint-lime drizzle'],
        ['Coleslaw', 'Creamy shredded cabbage and carrot salad']
      ]
    },
    {
      name: 'Roti, Naan & Kulcha', icon: '🫓', items: [
        ['Butter Naan', 'Soft, pillowy leavened flatbread brushed with butter from the tandoor'],
        ['Garlic Naan', 'Aromatic naan topped with minced garlic and fresh coriander']
      ]
    }
  ],
  nonveg: [
    {
      name: 'Pizza (Non-Veg)', icon: '🍕', items: [
        ['Chicken Tikka Pizza', 'Tandoori-spiced chicken on a cheesy tomato base'],
        ['Chicken BBQ Pizza', 'Smoky barbecue chicken with caramelised onions and peppers'],
        ['Chicken Loaded Pizza', 'Generously topped with multiple chicken preparations'],
        ['Pepperoni-Style Chicken Pizza', 'Sliced chicken sausage on classic mozzarella base']
      ]
    },
    {
      name: 'Non-Veg Starters', icon: '🔥', items: [
        ['Chicken Tikka', 'Tandoori marinated chicken pieces, charred and juicy'],
        ['Kunji Crispy Chi', "The Blue Moon's famed crispy chicken — crunchy, bold, irresistible", 'Signature'],
        ['Shanghai Chicken', 'A fiery, saucy Indo-Chinese classic that regulars swear by', 'Signature'],
        ['Chicken Chilli Dry', 'Stir-fried chicken with capsicum, green chilli, and soy'],
        ['Chicken Manchurian Dry', 'Crispy chicken in a tangy Manchurian glaze'],
        ['Chicken 65', 'Spiced, deep-fried chicken with curry leaves and chilli'],
        ['Chicken Lollipop', 'Glazed chicken winglets with a sweet and spicy coating'],
        ['Fish Fry', 'Crispy battered fish fillet seasoned with coastal spices'],
        ['Egg Chilli', 'Fried eggs tossed in Indo-Chinese chilli-soy sauce'],
        ['Egg Bhurji', 'Spiced scrambled eggs with onion, tomato, and coriander'],
        ['Prawn Stir Fry', 'Tossed prawns in garlic, pepper, and soy'],
        ['Mutton Seekh Kebab', 'Minced mutton shaped on skewers, grilled with herbs'],
        ['Chicken Seekh Kebab', 'Minced chicken skewers with spices and fresh mint']
      ]
    },
    {
      name: 'Indian Main Course (Non-Veg)', icon: '🍛', items: [
        ['Chicken Butter Masala', 'Rich, creamy tomato-butter sauce with tender chicken', 'Favourite'],
        ['Chicken Masala', 'Chicken cooked in a robust, layered Indian masala gravy'],
        ['Chicken Curry', 'Classic slow-cooked chicken curry, home-style and heartwarming'],
        ['Chicken Kadai', 'Wok-cooked chicken with capsicum, tomato, and bold spices'],
        ['Mutton Curry', 'Tender mutton in a deep, slow-simmered masala'],
        ['Mutton Masala', 'Robust mutton pieces in a thick, aromatic gravy'],
        ['Fish Curry', 'Assam-style fish in a tangy, turmeric-rich gravy'],
        ['Egg Curry', 'Boiled eggs in a spiced onion-tomato base']
      ]
    },
    {
      name: 'Local Chicken & Duck Specialties', icon: '🐔', items: [
        ['Deshi Chicken Masala', 'Free-range local chicken in traditional Assamese-style masala'],
        ['Deshi Chicken Curry', 'Rustic country-style chicken curry, slow and flavourful'],
        ['Duck Masala', 'Tender duck in bold, earthy spices — a Northeast classic'],
        ['Duck Curry', 'Slow-cooked duck in a fragrant local gravy']
      ]
    },
    {
      name: 'Chinese Main Course (Non-Veg)', icon: '🍜', items: [
        ['Chicken Hakka Noodles', 'Stir-fried noodles with chicken strips and wok-charred vegetables'],
        ['Chicken Fried Rice', 'Wok-tossed rice with egg, chicken, and Asian seasonings'],
        ['Chicken Chowmein', 'Smoky noodles with tender chicken and crisp veggies'],
        ['Chicken Manchurian Gravy', 'Crispy chicken balls in rich, tangy Manchurian sauce'],
        ['Egg Fried Rice', 'Classic Indo-Chinese egg-tossed rice'],
        ['Chilli Chicken Gravy', 'Fiery, saucy chicken with bell peppers in dark sauce']
      ]
    },
    {
      name: 'Biryani — Our Pride', icon: '🍚', items: [
        ['Chicken Biryani', 'Fragrant basmati layered with spiced chicken, slow-dum cooked to perfection', '#1 Bestseller'],
        ['Mutton Biryani', 'Rich, melt-in-mouth mutton with aromatic long-grain rice'],
        ['Egg Biryani', 'Perfectly boiled eggs nestled in spiced dum rice'],
        ['Fish Biryani', 'Flaky fish pieces cooked into fragrant basmati'],
        ['Prawn Biryani', 'Juicy prawns layered with saffron-tinted basmati'],
        ['Chicken Kachchi Biryani', 'Raw marinated chicken slow-cooked with the rice in dum style'],
        ['Deshi Chicken Biryani', 'Local free-range chicken biryani with rustic Assamese spicing'],
        ['Duck Biryani', 'A regional specialty — tender duck in aromatic dum rice']
      ]
    },
    {
      name: 'Rolls (Non-Veg)', icon: '🌮', items: [
        ['Chicken Roll', 'Spiced chicken filling in a soft paratha roll with mint chutney'],
        ['Egg Roll', 'Egg-wrapped paratha roll with spiced filling'],
        ['Chicken Tikka Roll', 'Tandoori chicken in a flaky paratha with onions and chutney'],
        ['Mutton Roll', 'Tender mutton keema wrapped in a crisp, layered paratha'],
        ['Fish Roll', 'Seasoned fish pieces in a soft, toasted wrap']
      ]
    },
    {
      name: 'Burgers (Non-Veg)', icon: '🍔', items: [
        ['Chicken Burger', 'Crispy fried chicken patty with lettuce, cheese sauce, and pickles in a toasted bun'],
        ['Spicy Chicken Burger', 'Fiery crumbed chicken with jalapeños and chipotle mayo'],
        ['Egg Burger', 'Double egg patty with cheese and house-made sauce'],
        ['Chicken Zinger Burger', 'Crunchy, seasoned chicken fillet in a toasted sesame bun']
      ]
    },
    {
      name: 'Egg Dishes', icon: '🥚', items: [
        ['Masala Omelette', 'Fluffy omelette with onions, tomatoes, green chilli, and coriander'],
        ['Boiled Eggs', 'Simple, perfectly boiled']
      ]
    },
    {
      name: 'Salads (Non-Veg)', icon: '🥗', items: [
        ['Chicken Salad', 'Sliced grilled chicken over fresh greens with lemon-herb dressing']
      ]
    }
  ],
  beverages: [
    { name: 'Soft Drinks', items: [['Coca-Cola'], ['Pepsi'], ['Sprite / 7Up'], ['Thums Up'], ['Maaza (Mango)'], ['Limca']] },
    { name: 'Fresh Juices', items: [['Fresh Lime Soda (Sweet / Salted / Mixed)'], ['Fresh Orange Juice'], ['Watermelon Juice'], ['Pineapple Juice'], ['Mixed Fruit Juice']] },
    { name: 'Shakes & Smoothies', items: [['Mango Shake'], ['Banana Shake'], ['Chocolate Shake'], ['Strawberry Shake'], ['Mixed Berry Smoothie']] },
    { name: 'Hot Beverages', items: [['Masala Chai', 'Spiced Indian milk tea with ginger and cardamom'], ['Black Tea'], ['Filter Coffee'], ['Hot Chocolate']] },
    { name: 'Mocktails', items: [['Blue Moon Splash', 'House specialty mocktail — blue curaçao syrup, lime, soda', 'House Special'], ['Virgin Mojito', 'Fresh mint, lime, sugar syrup, and soda'], ['Passion Fruit Cooler', 'Tangy fruit blend with a salted rim'], ['Rose Lemonade', 'Chilled lemonade with rose syrup and basil seeds']] },
    { name: 'Water', items: [['Mineral Water (500ml / 1L)'], ['Sparkling Water']] }
  ]
};

const foodContainer = document.querySelector('[data-menu-food]');
const beverageContainer = document.querySelector('[data-menu-beverages]');

function safeId(value) {
  return value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function itemMarkup(item, kind) {
  const [name, description = 'A refreshing choice from The Blue Moon.', badge] = item;
  const indicator = kind === 'veg'
    ? '<span class="veg-dot" aria-label="Vegetarian"></span>'
    : kind === 'nonveg'
      ? '<span class="nonveg-dot" aria-label="Non-vegetarian"></span>'
      : '<span class="card-number" aria-hidden="true">◌</span>';
  return `<article class="menu-item">${indicator}<div><h4>${name}${badge ? ` <span class="menu-badge">${badge}</span>` : ''}</h4><p>${description}</p></div></article>`;
}

function categoryMarkup(category, kind) {
  const id = `${kind}-${safeId(category.name)}`;
  return `<section class="menu-category" id="${id}"><div class="category-title"><span aria-hidden="true">${category.icon || '✦'}</span><h3>${category.name}</h3></div><div class="menu-items">${category.items.map((item) => itemMarkup(item, kind)).join('')}</div></section>`;
}

function renderFood(kind = 'veg') {
  if (!foodContainer) return;
  const title = kind === 'veg' ? 'Vegetarian Menu' : 'Non-Vegetarian Menu';
  const indicator = kind === 'veg' ? '<span class="veg-dot"></span>' : '<span class="nonveg-dot"></span>';
  foodContainer.innerHTML = `<div class="menu-kind-header"><span></span>${indicator}<h2>${title}</h2></div>${menuData[kind].map((category) => categoryMarkup(category, kind)).join('')}`;
}

function renderBeverages() {
  if (!beverageContainer) return;
  beverageContainer.innerHTML = menuData.beverages.map((category) => categoryMarkup(category, 'beverage')).join('');
}

renderFood();
renderBeverages();

const primaryTabs = document.querySelector('.primary-tabs');
const tabButtons = document.querySelectorAll('.tab-button');
const menuPanels = document.querySelectorAll('.menu-panel');

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.tab;
    tabButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    menuPanels.forEach((panel) => { panel.hidden = panel.dataset.panel !== target; });
    primaryTabs.dataset.active = target;
  });
});

document.querySelectorAll('.subtab-button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.subtab-button').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    renderFood(button.dataset.kind);
  });
});

document.querySelectorAll('.beverage-tab').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.beverage-tab').forEach((item) => item.classList.toggle('active', item === button));
    document.getElementById(`beverage-${safeId(button.dataset.category)}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
