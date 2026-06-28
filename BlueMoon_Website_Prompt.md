# THE BLUE MOON — FINAL WEBSITE GENERATION PROMPT

## Premium Multi-Page Restaurant Website | Pathsala, Assam

---

══════════════════════════════════════════════

## MASTER BRIEF & DESIGN PHILOSOPHY

══════════════════════════════════════════════

Build a **premium, multi-page restaurant website** for **The Blue Moon**, located in Pathsala, Assam. The site must feel agency-crafted — luxurious, tactile, and alive — with no trace of AI template aesthetics. Think: a Michelin-starred restaurant website meets a Northeast India boutique dining destination.

**Pages Required:** Home · Menu · About Us · Visit Us  
**Navigation:** Sticky top nav with logo left, page links center, CTA button ("Reserve a Table") right  
**Mobile-first:** Every section must be flawlessly responsive down to 375px  
**Performance:** Lazy-load all images; use CSS animations over JS where possible  
**Tone:** Warm, confident, inviting — never generic or corporate

---

══════════════════════════════════════════════

## DESIGN SYSTEM

══════════════════════════════════════════════

### COLOR PALETTE — "Midnight Saffron"

--midnight:       #0A0A0F   /*Deep near-black — primary background */
--charcoal:       #141420   /* Section backgrounds, cards */
--surface:        #1C1C2E   /* Input fields, nav fill */
--saffron:        #F5A623   /* Primary accent — CTAs, highlights, hover states */
--saffron-glow:   #FFB84D   /* Lighter saffron for glow effects */
--ivory:          #FAF6EE   /* Primary text on dark */
--muted:          #9A9AAF   /* Secondary text, captions */
--leaf:           #4CAF5C   /* Veg indicator dot */
--crimson:        #E04848   /* Non-veg indicator dot */
--glass:          rgba(255,255,255,0.04)   /* Glassmorphism cards */
--glass-border:   rgba(255,255,255,0.08)   /* Card borders*/

### TYPOGRAPHY

Display / Hero Headlines:  "Playfair Display" (Google Fonts) — Italic for taglines, Bold for impact
Body / UI Text:            "DM Sans" (Google Fonts) — Clean, modern, highly legible
Accent / Labels:           "DM Mono" (Google Fonts) — Category tags, rating chips, small labels



**Type Scale:**

- Hero H1: clamp(3rem, 7vw, 6.5rem) — Playfair Display Bold
- Section H2: clamp(2rem, 4vw, 3.5rem) — Playfair Display
- Subheadings H3: 1.5rem — DM Sans SemiBold
- Body: 1rem / line-height 1.7 — DM Sans Regular
- Labels/Tags: 0.75rem / letter-spacing 0.12em — DM Mono Uppercase

### VISUAL SIGNATURE — "The Moonrise Effect"

Every major section has a **radial glow** — a soft saffron/amber radial gradient emanating from behind key content (like moonlight behind clouds). This is the single unforgettable element: `background: radial-gradient(ellipse 60% 40% at 50% 0%, rgba(245,166,35,0.12) 0%, transparent 70%)`. Apply subtly per section so it feels atmospheric, not garish.

### MOTION & ANIMATION LANGUAGE

 **Page entrance:** Sections fade + slide up 30px on scroll-into-view (Intersection Observer), 600ms ease-out
 **Hover on cards:** translateY(-6px) + box-shadow deepens + subtle saffron border glow (200ms ease)
 **Hero particles:** 20–25 tiny golden dots slowly drifting upward (CSS @keyframes), opacity 0.3–0.6
 **Nav:** Background blurs to `backdrop-filter: blur(20px)` on scroll past 80px
 **CTA buttons:** Saffron fill with radial ripple on click; on hover, slight scale(1.04)
 **Menu tabs:** Smooth underline slide indicator between active tabs
 **Image reveal:** Clip-path wipe from left on scroll reveal (optional, on hero images)
 **Respect `prefers-reduced-motion`:** wrap all animations in a media query check

### LAYOUT PHILOSOPHY

 Max content width: 1240px, centered with `padding: 0 clamp(1rem, 5vw, 4rem)`
 Section vertical padding: `clamp(5rem, 10vw, 9rem)` top and bottom
 Cards use `border-radius: 16px` consistently
 Grid: CSS Grid for menu layouts, Flexbox for nav and inline content
 Glass cards: `background: var(--glass); border: 1px solid var(--glass-border); backdrop-filter: blur(12px)`

---

══════════════════════════════════════════════

## PAGE 1: HOME

══════════════════════════════════════════════

### SECTION 1 — HERO

**Full-viewport hero.** Dark background (`--midnight`). Moonrise glow from top-center.

**Left column (60%):**

- Small eyebrow label (DM Mono, saffron): `✦ PATHSALA'S MOST LOVED RESTAURANT`
- Main headline (Playfair Display Bold, ivory, H1):
  > "Where Every Meal  
  > Becomes a Memory"
- Subheadline (DM Sans, muted, 1.125rem):
  > "Multi-cuisine dining crafted with heart — from aromatic biryanis and sizzling starters to creative pizzas and comfort Chinese. Open daily until 10:30 PM."
- Two CTA buttons side by side:
  - **Primary:** Saffron fill, dark text — "Explore Our Menu →"
  - **Secondary:** Ghost/outline saffron — "Reserve a Table"
- Trust bar below CTAs (flex row, small icons):
  - ⭐ **4.7 Rating** · 657+ Reviews
  - 🌙 **Est. Pathsala's Favourite**
  - 👩‍🍳 **Women-Owned**
  - 🏳️‍🌈 **LGBTQ+ Friendly**

**Right column (40%):**

- Floating image composition: a moody, warm-lit food photograph (biryani or signature dish) with rounded corners and a soft saffron drop shadow. Stack a second smaller card below it showing: `"Superb quality food, calm and cool staff, reasonable prices"` — styled as a floating review card with a 5-star row and a reviewer avatar circle.
- Drifting particle dots in background (CSS animation).

**Bottom of hero:** Thin horizontal marquee/ticker scrolling text (DM Mono, muted):  
`CHICKEN BIRYANI · PANEER STEAM MOMOS · SHANGHAI CHICKEN · LOADED CHICKEN PIZZA · CHICKEN BUTTER MASALA · VEG PULAO · KUNJI CRISPY CHI · DINE-IN · TAKEAWAY · DELIVERY ·` (repeat)

---

### SECTION 2 — WHAT MAKES US SPECIAL

**Headline:** "The Blue Moon Promise"  
**Subtext:** "We don't just serve food — we serve experiences worth coming back for."

**3-column card grid (glassmorphism cards):**

**Card 1 — Quality You Can Taste**  
Icon: 🍽️ (stylized)  
"From locally sourced ingredients to every stirred sauce, our kitchen runs on pride. No shortcuts, no compromises — just flavour you remember."

**Card 2 — A Space for Every Occasion**  
Icon: 🎉  
"Birthday dinners, friend hangouts, family meals, or a quick lunch — The Blue Moon sets the right mood for every gathering, every time."

**Card 3 — Warm Hospitality, Always**  
Icon: 🤝  
"Our team treats you like a guest at home. Calm, attentive, and genuinely happy to see you — because great food tastes even better with great service."

---

### SECTION 3 — FEATURED DISHES / BESTSELLERS

**Headline:** "Fan Favourites"  
**Subtext:** "Dishes our regulars can't stop ordering — and you'll understand why."

**Horizontal scroll card row (mobile: scroll; desktop: 4-col grid):**

Each dish card has:

- Stylized food image placeholder (dark card with saffron shimmer placeholder)
- Veg/Non-Veg indicator dot (green leaf circle / red square — standard FSSAI style)
- Dish name (DM Sans SemiBold)
- Short descriptor (1 sentence, muted)
- Small tag "BESTSELLER ★" in saffron

**Cards:**

1. 🔴 **Chicken Biryani** — Fragrant basmati layered with tender chicken, slow-cooked in aromatic spices. Our most-ordered dish.
2. 🔴 **Kunji Crispy Chi** — Signature crispy chicken that our regulars rave about. Crunchy outside, juicy inside.
3. 🔴 **Shanghai Chicken** — Bold Indo-Chinese flavours with a fiery, glossy sauce that keeps you coming back.
4. 🟢 **Paneer Steam Momos** — Delicate steamed dumplings filled with spiced cottage cheese. A comfort-food classic.
5. 🔴 **Fully Loaded Chicken Pizza** — Stacked with toppings, big on flavour — because why settle for half?
6. 🟢 **Veg Pulao** — Light, fragrant, and satisfying — the perfect balance of spice and simplicity.

**CTA below:** `View Full Menu →` (saffron button, centered)

---

### SECTION 4 — REVIEW SPOTLIGHT

Dark section. Moonrise glow from center.

**Headline (Playfair, Italic):** *"657 people have spoken."*  
**Sub:** "Don't take our word for it."

**3-column testimonial cards (glassmorphism):**

**Card 1:**  
⭐⭐⭐⭐⭐  
*"Great place for private parties — just celebrated a birthday here. The atmosphere, food, and service — everything is up to the mark. Most importantly, the quality justifies the price."*  
— Bidyut Junior · Google Review

**Card 2:**  
⭐⭐⭐⭐⭐  
*"Food was excellent as always. I'm a regular customer and never disappointed. Kunji Crispy Chi, Shanghai Chicken and Fully Loaded Chicken Pizza are very good."*  
— Barasha Sarma · Regular Customer

**Card 3:**  
⭐⭐⭐⭐⭐  
*"The service is top-notch and the menu offers a variety of mouthwatering dishes. Superb quality food, calm and cool staff, and reasonable prices."*  
— Verified Google Review

**Below cards:** Star rating display — large `4.7` in saffron Playfair Display + small text "out of 5 · 657 reviews on Google"

---

### SECTION 5 — INSTAGRAM FEED

**Headline:** "Follow Our Story"  
**Subtext:** "A peek into the kitchen, the crowd, and the plate."

**Instagram handle link:** [@theblue_moon](https://instagram.com/theblue_moon) — displayed as a clickable pill button with the Instagram gradient icon.

**6-cell grid (3×2 desktop, 2×3 mobile):** Placeholder image tiles with a hover overlay showing the Instagram icon and "View on Instagram" text with a fade animation. Each cell links to: `https://www.instagram.com/theblue_moon/`

**CTA:** `Follow @theblue_moon on Instagram` — gradient border button matching Instagram's purple-orange gradient

---

### SECTION 6 — QUICK INFO STRIP

Full-width dark strip. 4 info columns:

| 🕙 Hours | 📍 Location | 📞 Call Us | 🛵 Order |
|---|---|---|---|
| Open Daily · Closes 10:30 PM | Uttar Patti, Pathsala, Assam 781325 | 096786 65171 | Dine-in · Takeaway · Drive-through · Delivery |

**CTA:** `Get Directions →` · `Call Now →` (two ghost buttons)

---

══════════════════════════════════════════════

## PAGE 2: MENU

══════════════════════════════════════════════

### HERO BANNER — MENU PAGE

Shorter hero (50vh). Dark background with saffron moonrise glow from center.  
**Headline:** "What's Cooking Today"  
**Subtext:** "Explore our full spread — from street-style starters to biryani royale."  
**Price note (DM Mono, muted):** `₹200 – ₹400 per person · Prices vary by dish`

---

### TAB NAVIGATION — PRIMARY CATEGORIES

Two large tabs, centered, with an animated sliding underline:


[ 🍽  FOOD ]     [ 🥤  BEVERAGES ]

Tab active state: saffron underline + saffron text  
Inactive: muted  
Smooth tab-switch with content fade-in (300ms)

---

### TAB 1: FOOD

#### FOOD SUB-TABS (secondary level inside Food tab)

[ 🟢 VEG ]     [ 🔴 NON-VEG ]

---

#### 🟢 VEG MENU

Each item is a horizontal card row: `[Name] · [Descriptor]` — no price  
Veg indicator: green circle (●) before dish name  
Cards in a 2-column grid on desktop, 1-column on mobile

---

**🍕 PIZZA**

- ● Veggie Paradise Pizza — Loaded with fresh garden vegetables on a crisp hand-tossed base
- ● Margherita Pizza — Classic tomato sauce, mozzarella, and fresh basil — timeless and perfect
- ● Cottage Cheese Pizza — Creamy paneer chunks with herbs and a golden cheesy crust
- ● Paneer BBQ Pizza — Smoky BBQ sauce with soft paneer and bell peppers

**🥗 STARTER VEG**

- ● Paneer Tikka — Marinated cottage cheese cubes grilled to charred perfection
- ● Veg Crispy — Battered mixed vegetables fried to a satisfying crunch
- ● Corn Cheese Balls — Creamy corn-and-cheese centres with a golden exterior
- ● Veg Manchurian — Spiced vegetable dumplings in a tangy, umami-rich sauce
- ● Paneer Chilli Dry — Stir-fried paneer with capsicum, soy, and chilli
- ● Spring Rolls (Veg) — Crispy rolls filled with shredded vegetables and glass noodles
- ● Mushroom Stir Fry — Sautéed mushrooms tossed in garlic, pepper, and soy
- ● Gobi 65 — Crispy cauliflower florets in a spiced South-Indian-style dry sauce

**🫕 DAL**

- ● Dal Tadka — Yellow lentils tempered with cumin, garlic, and dried red chilli
- ● Dal Makhani — Slow-cooked black lentils in a buttery, cream-rich sauce
- ● Dal Fry — Simple, hearty lentils seasoned with onion-tomato masala

**🍛 INDIAN MAIN COURSE (VEG)**

- ● Paneer Butter Masala — Cottage cheese in a silky, mildly spiced tomato-cream gravy
- ● Paneer Masala — Paneer in a bold, rustic onion-tomato masala
- ● Mix Veg Curry — Seasonal vegetables in a richly spiced Indian curry base
- ● Aloo Jeera — Baby potatoes tossed in cumin, coriander, and green chilli
- ● Palak Paneer — Fresh spinach puree with soft paneer cubes
- ● Shahi Paneer — Paneer in a regal cashew-and-cream korma-style gravy
- ● Matar Paneer — Green peas and paneer in a tangy, spiced tomato sauce
- ● Veg Kofta — Soft fried vegetable balls in a luscious golden gravy
- ● Chana Masala — Robust chickpeas slow-cooked in Punjabi-style spiced masala
- ● Mushroom Masala — Button mushrooms in a thick, fragrant masala curry

**🍜 CHINESE MAIN COURSE (VEG)**

- ● Veg Hakka Noodles — Stir-fried noodles with crisp vegetables in Indo-Chinese seasoning
- ● Veg Fried Rice — Wok-tossed rice with mixed vegetables, soy, and sesame
- ● Veg Chowmein — Thin noodles sautéed with vegetables in a savoury, smoky sauce
- ● Veg Manchurian Gravy — Spiced vegetable balls in a dark, tangy Manchurian sauce
- ● Veg Chilli Garlic Noodles — Heat-forward noodles with garlic and chilli for bold palates
- ● Veg Fried Momos — Pan-fried stuffed dumplings with a slightly crisp exterior
- ● Vegetable Clear Soup — Light, comforting broth with thin-sliced vegetables

**🍚 INDIAN RICE (VEG)**

- ● Veg Pulao — Fragrant basmati cooked with seasonal vegetables and whole spices
- ● Jeera Rice — Simple, buttery cumin rice — the perfect companion to any curry
- ● Curd Rice — Cooling yoghurt rice with a mustard-curry leaf tempering

**🌮 ROLLS & WRAPS (VEG)**

- ● Paneer Roll — Spiced paneer filling wrapped in a soft, flaky paratha roll
- ● Veg Roll — Mixed vegetable and sauce filling in a paratha wrap
- ● Spring Roll (Veg) — Crispy cylindrical roll with a savoury vegetable interior

**🍔 BURGERS (VEG)**

- ● Veg Burger — Crispy vegetable patty with lettuce, cheese, and house sauce in a toasted bun

**🥗 SALADS**

- ● Garden Fresh Salad — Sliced cucumbers, tomatoes, onions, and lemon dressing
- ● Paneer Salad — Cubed fresh paneer over greens with a mint-lime drizzle
- ● Coleslaw — Creamy shredded cabbage and carrot salad

**🫓 ROTI, NAAN & KULCHA**

- ● Butter Naan — Soft, pillowy leavened flatbread brushed with butter from the tandoor
- ● Garlic Naan — Aromatic naan topped with minced garlic and fresh coriander

---

#### 🔴 NON-VEG MENU

Non-veg indicator: red square (■) before dish name

---

**🍕 PIZZA (NON-VEG)**

- ■ Chicken Tikka Pizza — Tandoori-spiced chicken on a cheesy tomato base
- ■ Chicken BBQ Pizza — Smoky barbecue chicken with caramelised onions and peppers
- ■ Chicken Loaded Pizza — Generously topped with multiple chicken preparations
- ■ Pepperoni-Style Chicken Pizza — Sliced chicken sausage on classic mozzarella base

**🔥 NON-VEG STARTERS**

- ■ Chicken Tikka — Tandoori marinated chicken pieces, charred and juicy
- ■ Kunji Crispy Chi ⭐ SIGNATURE — The Blue Moon's famed crispy chicken — crunchy, bold, irresistible
- ■ Shanghai Chicken ⭐ SIGNATURE — A fiery, saucy Indo-Chinese classic that regulars swear by
- ■ Chicken Chilli Dry — Stir-fried chicken with capsicum, green chilli, and soy
- ■ Chicken Manchurian Dry — Crispy chicken in a tangy Manchurian glaze
- ■ Chicken 65 — Spiced, deep-fried chicken with curry leaves and chilli
- ■ Chicken Lollipop — Glazed chicken winglets with a sweet and spicy coating
- ■ Fish Fry — Crispy battered fish fillet seasoned with coastal spices
- ■ Egg Chilli — Fried eggs tossed in Indo-Chinese chilli-soy sauce
- ■ Egg Bhurji — Spiced scrambled eggs with onion, tomato, and coriander
- ■ Prawn Stir Fry — Tossed prawns in garlic, pepper, and soy
- ■ Mutton Seekh Kebab — Minced mutton shaped on skewers, grilled with herbs
- ■ Chicken Seekh Kebab — Minced chicken skewers with spices and fresh mint

**🍛 INDIAN MAIN COURSE (NON-VEG)**

- ■ Chicken Butter Masala ⭐ — Rich, creamy tomato-butter sauce with tender chicken
- ■ Chicken Masala — Chicken cooked in a robust, layered Indian masala gravy
- ■ Chicken Curry — Classic slow-cooked chicken curry, home-style and heartwarming
- ■ Chicken Kadai — Wok-cooked chicken with capsicum, tomato, and bold spices
- ■ Mutton Curry — Tender mutton in a deep, slow-simmered masala
- ■ Mutton Masala — Robust mutton pieces in a thick, aromatic gravy
- ■ Fish Curry — Assam-style fish in a tangy, turmeric-rich gravy
- ■ Egg Curry — Boiled eggs in a spiced onion-tomato base

**🐔 LOCAL CHICKEN & DUCK SPECIALTIES**

- ■ Deshi Chicken Masala — Free-range local chicken in traditional Assamese-style masala
- ■ Deshi Chicken Curry — Rustic country-style chicken curry, slow and flavourful
- ■ Duck Masala — Tender duck in bold, earthy spices — a Northeast classic
- ■ Duck Curry — Slow-cooked duck in a fragrant local gravy

**🍜 CHINESE MAIN COURSE (NON-VEG)**

- ■ Chicken Hakka Noodles — Stir-fried noodles with chicken strips and wok-charred vegetables
- ■ Chicken Fried Rice — Wok-tossed rice with egg, chicken, and Asian seasonings
- ■ Chicken Chowmein — Smoky noodles with tender chicken and crisp veggies
- ■ Chicken Manchurian Gravy — Crispy chicken balls in rich, tangy Manchurian sauce
- ■ Egg Fried Rice — Classic Indo-Chinese egg-tossed rice
- ■ Chilli Chicken Gravy — Fiery, saucy chicken with bell peppers in dark sauce

**🍚 BIRYANI** ⭐ OUR PRIDE

- ■ Chicken Biryani ⭐ #1 BESTSELLER — Fragrant basmati layered with spiced chicken, slow-dum cooked to perfection
- ■ Mutton Biryani — Rich, melt-in-mouth mutton with aromatic long-grain rice
- ■ Egg Biryani — Perfectly boiled eggs nestled in spiced dum rice
- ■ Fish Biryani — Flaky fish pieces cooked into fragrant basmati
- ■ Prawn Biryani — Juicy prawns layered with saffron-tinted basmati
- ■ Chicken Kachchi Biryani — Raw marinated chicken slow-cooked with the rice in dum style
- ■ Deshi Chicken Biryani — Local free-range chicken biryani with rustic Assamese spicing
- ■ Duck Biryani — A regional specialty — tender duck in aromatic dum rice

**🌮 ROLLS (NON-VEG)**

- ■ Chicken Roll — Spiced chicken filling in a soft paratha roll with mint chutney
- ■ Egg Roll — Egg-wrapped paratha roll with spiced filling
- ■ Chicken Tikka Roll — Tandoori chicken in a flaky paratha with onions and chutney
- ■ Mutton Roll — Tender mutton keema wrapped in a crisp, layered paratha
- ■ Fish Roll — Seasoned fish pieces in a soft, toasted wrap

**🍔 BURGERS (NON-VEG)**

- ■ Chicken Burger — Crispy fried chicken patty with lettuce, cheese sauce, and pickles in a toasted bun
- ■ Spicy Chicken Burger — Fiery crumbed chicken with jalapeños and chipotle mayo
- ■ Egg Burger — Double egg patty with cheese and house-made sauce
- ■ Chicken Zinger Burger — Crunchy, seasoned chicken fillet in a toasted sesame bun

**🥚 EGG DISHES**

- ■ Masala Omelette — Fluffy omelette with onions, tomatoes, green chilli, and coriander
- ■ Boiled Eggs — Simple, perfectly boiled

**🥗 SALADS (NON-VEG)**

- ■ Chicken Salad — Sliced grilled chicken over fresh greens with lemon-herb dressing

---

### TAB 2: BEVERAGES

**Sub-categories (pill tabs or horizontal scroll labels):**
`Soft Drinks · Juices · Shakes & Smoothies · Hot Beverages · Mocktails · Water`

**Soft Drinks**

- Coca-Cola
- Pepsi
- Sprite / 7Up
- Thums Up
- Maaza (Mango)
- Limca

**Fresh Juices**

- Fresh Lime Soda (Sweet / Salted / Mixed)
- Fresh Orange Juice
- Watermelon Juice
- Pineapple Juice
- Mixed Fruit Juice

**Shakes & Smoothies**

- Mango Shake
- Banana Shake
- Chocolate Shake
- Strawberry Shake
- Mixed Berry Smoothie

**Hot Beverages**

- Masala Chai — Spiced Indian milk tea with ginger and cardamom
- Black Tea
- Filter Coffee
- Hot Chocolate

**Mocktails**

- Blue Moon Splash — House specialty mocktail (blue curaçao syrup, lime, soda)
- Virgin Mojito — Fresh mint, lime, sugar syrup, and soda
- Passion Fruit Cooler — Tangy fruit blend with a salted rim
- Rose Lemonade — Chilled lemonade with rose syrup and basil seeds

**Water**

- Mineral Water (500ml / 1L)
- Sparkling Water

---

### MENU PAGE FOOTER CTA

Dark strip with moonrise glow.  
**Headline:** "Can't Decide? Let Us Surprise You."  
**Sub:** "Ask our team for today's chef recommendation — there's always something special off the menu."  
**Button:** `Call to Order — 096786 65171` (saffron button)

---

══════════════════════════════════════════════

## PAGE 3: ABOUT US

══════════════════════════════════════════════

### SECTION 1 — BRAND STORY HERO

Full-width dark section. Moonrise glow from top-left.

**Eyebrow label (DM Mono, saffron):** `✦ OUR STORY`  
**Headline (Playfair Display, H1):**  
> "Born from a Love of  
> Good Food & Good People"

**Body text (2 paragraphs):**

> The Blue Moon didn't start as a restaurant — it started as a belief. A belief that great food shouldn't be reserved for big cities, and that a neighbourhood in Pathsala deserves a dining experience that's warm, affordable, and genuinely excellent.

> Since opening our doors in Uttar Patti, we've welcomed students, families, working professionals, and visitors from across Assam. Every dish that leaves our kitchen carries the same intention: to make the person eating it feel genuinely cared for.

**Side image:** Atmospheric interior shot or kitchen scene placeholder, styled with a warm amber overlay filter.

---

### SECTION 2 — OUR VALUES (3-COLUMN GLASS CARDS)

**Headline:** "What Drives Us"

**Card 1 — Women-Led, Community-Rooted**  
🏳️‍🌈🙋‍♀️  
"The Blue Moon is proudly women-owned — built on resilience, warmth, and the determination to create something meaningful for our community. We run an inclusive, welcoming space for everyone."

**Card 2 — Inclusive by Principle**  
❤️  
"We are openly LGBTQ+ friendly. Our doors are open to every person, every identity, every story. The Blue Moon is a space where you can simply be yourself."

**Card 3 — Quality Without Compromise**  
⭐  
"A 4.7 rating across 657 reviews doesn't happen by accident. We obsess over freshness, consistency, and flavour — because your trust is something we earn with every single plate."

---

### SECTION 3 — BY THE NUMBERS

Saffron number highlights on dark background. 4-column stat row.

| `4.7 ★` | `657+` | `₹200–₹400` | `10:30 PM` |
|---|---|---|---|
| Average Rating | Happy Reviews | Per Person Price Range | Closing Time Daily |

---

### SECTION 4 — WHAT OUR GUESTS SAY

**Headline (Playfair Italic):** *"Their words, not ours."*

Quote cards with floating design (same style as Home review section). Include 2 more reviews:

**Card 1:**  
*"We ordered paneer steam momos, chicken masala, and veg pulao — all were exceptional. This place has a calm vibe and the staff is genuinely warm. Will be back soon."*  
— A Happy Guest · Google Review

**Card 2:**  
*"Celebrated a birthday here with friends. The atmosphere was perfect, the food was delicious, and the service was attentive throughout the evening. Highly recommend for group dinners."*  
— Bidyut Junior · Google Review

---

### SECTION 5 — OUR COMMITMENT

Full-width horizontal band, dark background with a soft saffron gradient border top and bottom.

> *"Whether you're having a quiet solo lunch, a family celebration, or a party with friends — The Blue Moon is committed to making your experience worth telling others about. That's not a slogan. It's why we show up every day."*  
> — **The Blue Moon Team**

CTA: `Meet Us In Person →` (links to Visit Us page)

---

══════════════════════════════════════════════

## PAGE 4: VISIT US

══════════════════════════════════════════════

### SECTION 1 — VISIT US HERO

**Headline (Playfair Display):**  
> "You're Always Welcome  
> at The Blue Moon"

**Sub:** "Find us in the heart of Pathsala — open every day until 10:30 PM."

---

### SECTION 2 — ESSENTIAL INFO (2-COLUMN LAYOUT)

**Left column — Info Cards:**

**📍 Location**  
G55G+X87, Uttar Patti, Pathsala  
Assam 781325, India  
`[Open in Google Maps →]` (saffron link)

**📞 Contact**  
096786 65171  
`[Tap to Call →]` (saffron button)

**🕘 Hours**  
Open Daily · Closes 10:30 PM  
*(Busiest on Sundays — book early!)*

**🛵 How to Dine With Us**  
✔ Dine-In Available  
✔ Drive-Through Available  
✔ Takeaway  
✔ No-Contact Delivery  

**🌐 Social**  
[instagram.com/theblue_moon](https://instagram.com/theblue_moon) ← clickable

---

**Right column — Google Maps Embed:**  
Embed Google Maps for coordinates near Uttar Patti, Pathsala, Assam with a pinned marker. Style: dark map tiles (if supported). If not, standard embed with `border-radius: 16px` and a saffron border overlay.

```html
<iframe 
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3595.XXX!2d91.XXX!3d26.XXX!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sThe+Blue+Moon+Pathsala!5e0!3m2!1sen!2sin!4v1"
  width="100%" height="420" 
  style="border:0; border-radius:16px;" 
  allowfullscreen="" loading="lazy">
</iframe>
```

_(Use actual coordinates: Pathsala, Assam, approx. 26.31°N, 91.05°E)*

---

### SECTION 3 — POPULAR TIMES

**Headline:** "When to Visit"  
**Subtext:** "Plan your visit to avoid the rush — or embrace it."

Visual bar chart (CSS-only, animated on scroll) showing typical busy hours:

- Lunch rush: 12:00 PM – 2:00 PM (moderate)
- Evening peak: 6:30 PM – 9:30 PM (busiest)
- Sundays: **Busier than usual** ← badge/label
- Quieter: 9:00 AM – 11:00 AM, 3:00 PM – 5:00 PM

Small note (DM Mono, muted): `Popular times data sourced from visitor reports`

---

### SECTION 4 — INSTAGRAM FEED (VISIT US VERSION)

**Headline:** "Follow the Vibe"  
**Subtext:** "From our kitchen to your feed — stay connected with The Blue Moon."

4-cell grid (2×2, larger tiles than homepage version). Each tile links to Instagram profile. Hover overlay with Instagram icon and soft blur.

**Instagram handle:** `@theblue_moon`  
**Link:** `https://www.instagram.com/theblue_moon/`

**CTA button:** `Follow on Instagram` — with Instagram gradient border (purple to orange)

---

### SECTION 5 — RESERVATION / CONTACT STRIP

Full-width dark strip.

**Headline:** "Planning Something Special?"  
**Sub:** "Whether it's a birthday, anniversary, or corporate lunch — let us know and we'll take care of the rest."

**Two CTA buttons:**

- `📞 Call to Reserve — 096786 65171` (primary saffron)
- `🗺 Get Directions` (ghost)

---

══════════════════════════════════════════════

## GLOBAL COMPONENTS

══════════════════════════════════════════════

### NAVIGATION (Sticky, Full-Width)

[🌙 THE BLUE MOON]    [Home]  [Menu]  [About Us]  [Visit Us]    [Reserve a Table ▶]

- Background: transparent on load → `rgba(10,10,15,0.92)` with `backdrop-filter: blur(20px)` on scroll
- Logo: DM Mono or custom wordmark, white with a small saffron moon glyph (🌙) or CSS crescent
- Active page: saffron underline
- Mobile: hamburger menu → full-screen slide-in overlay with large nav links
- CTA button: saffron pill, hover scale(1.04)

---

### FOOTER

Dark background (`--midnight`). 4-column layout + bottom bar.

**Col 1 — Brand:**

- Logo mark + name
- *"Pathsala's favourite multi-cuisine restaurant — crafted with heart since day one."*
- Social icon: Instagram (gradient circle)

**Col 2 — Quick Links:**
Home · Menu · About Us · Visit Us · Reserve a Table

**Col 3 — Menu Highlights:**
Biryani · Momos · Pizza · Starters · Chinese · Beverages

**Col 4 — Contact:**
📍 Uttar Patti, Pathsala, Assam 781325  
📞 096786 65171  
🕘 Open daily until 10:30 PM  
🌐 instagram.com/theblue_moon

**Bottom Bar (hairline divider above):**
`© 2025 The Blue Moon · All Rights Reserved · Women-Owned · LGBTQ+ Friendly`

---

### BUTTON SYSTEM

**Primary:** `background: var(--saffron); color: #0A0A0F; padding: 0.875rem 2rem; border-radius: 50px; font-family: DM Sans; font-weight: 600; font-size: 0.9rem; letter-spacing: 0.04em; transition: all 200ms ease; hover: scale(1.04) brightness(1.1);`

**Secondary (Ghost):** `background: transparent; border: 1.5px solid var(--saffron); color: var(--saffron); same padding/radius; hover: background: rgba(245,166,35,0.08);`

**Text Link:** `color: var(--saffron); text-decoration: underline dotted; hover: text-decoration: solid;`

---

### VEG / NON-VEG INDICATORS (FSSAI Standard Style)

```css
.veg-dot {
  display: inline-block;
  width: 12px; height: 12px;
  border: 1.5px solid #4CAF5C;
  border-radius: 50%;
  position: relative;
}
.veg-dot::after {
  content: '';
  position: absolute;
  width: 6px; height: 6px;
  background: #4CAF5C;
  border-radius: 50%;
  top: 50%; left: 50%;
  transform: translate(-50%,-50%);
}
.nonveg-dot {
  display: inline-block;
  width: 12px; height: 12px;
  border: 1.5px solid #E04848;
  position: relative; /* square */
}
.nonveg-dot::after {
  content: '';
  position: absolute;
  width: 6px; height: 6px;
  background: #E04848;
  /* triangle pointing up */
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
  top: 50%; left: 50%;
  transform: translate(-50%,-50%);
}
```

---

### SCROLL ANIMATION (Intersection Observer Template)

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
```

```css
.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 600ms ease-out, transform 600ms ease-out;
}
.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}
@media (prefers-reduced-motion: reduce) {
  .animate-on-scroll {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```

---

### FLOATING PARTICLES (CSS ONLY — HERO BG)

```css
@keyframes drift {
  0%   { transform: translateY(0)    opacity: 0; }
  10%  { opacity: 0.5; }
  90%  { opacity: 0.3; }
  100% { transform: translateY(-120vh); opacity: 0; }
}

.particle {
  position: absolute;
  width: 3px; height: 3px;
  background: var(--saffron);
  border-radius: 50%;
  animation: drift linear infinite;
  opacity: 0;
}
/* Generate 20 particles with JS, randomize left %, animation-duration (8–20s), animation-delay (0–10s) */
```

---

══════════════════════════════════════════════

## BUSINESS DATA REFERENCE (DO NOT ALTER)

══════════════════════════════════════════════

| Field | Value |
| --- | --- |
| Restaurant Name | The Blue Moon |
| Rating | 4.7 ⭐ (657 reviews) |
| Price Range | ₹200–₹400 per person |
| Type | Multi-cuisine Restaurant |
| Address | G55G+X87, Uttar Patti, Pathsala, Assam 781325 |
| Phone | 096786 65171 |
| Hours | Open Daily · Closes 10:30 PM |
| Services | Dine-in · Drive-through · Takeaway · No-Contact Delivery |
| Special Tags | LGBTQ+ Friendly · Women-Owned |
| Instagram | instagram.com/theblue_moon |
| Google Maps Plus Code | G55G+X87 Pathsala, Assam |

---

══════════════════════════════════════════════

## FINAL NOTES FOR THE WEBSITE AI

══════════════════════════════════════════════

1. **Do NOT use stock photo URLs** — use placeholder systems like `https://images.unsplash.com` with food/restaurant-related queries, or CSS gradient placeholders with food emoji labels for menu cards
2. **All images:** Apply a warm `filter: brightness(0.85) saturate(1.1)` to maintain dark aesthetic cohesion
3. **All external links** (Instagram, Maps): `target="_blank" rel="noopener noreferrer"`
4. **Phone number:** Wrap in `<a href="tel:+919678665171">096786 65171</a>`
5. **Font Loading:** Use `<link rel="preconnect">` for Google Fonts to minimize render-blocking
6. **Semantic HTML:** Use `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` correctly for SEO
7. **Meta tags per page:** Include unique `<title>` and `<meta name="description">` for each page
8. **Favicon:** Use a simple crescent moon (🌙) SVG or emoji favicon
9. **No placeholder lorem ipsum** — all copy is finalized above, use it as written
10. **Menu items marked ⭐ SIGNATURE / #1 BESTSELLER** should have a visual badge in the menu UI
11. The website should feel like it was made by a premium Bangalore or Mumbai digital agency — **not a template**

---

End of Prompt — The Blue Moon · Pathsala, Assam
