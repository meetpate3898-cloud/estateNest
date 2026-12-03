import "./index.css";

const img = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=84`;
const properties = [
  { id:1, name:"The Canyon House", city:"Los Angeles", location:"Hollywood Hills, Los Angeles", address:"8421 Skyline Drive, Los Angeles, CA 90046", price:4850000, display:"$4,850,000", beds:4,baths:5,area:4200,type:"Villa",purpose:"Buy", image:img("photo-1600585154340-be6161a56a0c"), gallery:[img("photo-1600585154340-be6161a56a0c",1600),img("photo-1600566753190-17f0baa2a6c3",1600),img("photo-1600607687920-4e2a09cf159d",1600)], description:"A quiet architectural retreat where warm stone, natural light and carefully framed canyon views create a refined sense of calm.", amenities:["Private pool","Landscaped garden","Home office","3-car garage","Smart home","Gated entry"] },
  { id:2, name:"Lakeview Residence", city:"Chicago", location:"Lincoln Park, Chicago", address:"1928 North Lakeview Avenue, Chicago, IL 60614", price:2650000, display:"$2,650,000", beds:3,baths:3,area:2180,type:"Apartment",purpose:"Buy", image:img("photo-1600607687939-ce8a6c25118c"), gallery:[img("photo-1600607687939-ce8a6c25118c",1600),img("photo-1600566753086-00f18fb6b3ea",1600),img("photo-1600573472592-401b489a3cdc",1600)], description:"An elevated lakefront home with generous entertaining spaces, tailored finishes and uninterrupted views across the city.", amenities:["Lake views","Club lounge","Fitness studio","Concierge","2-car garage","Pool"] },
  { id:3, name:"Olive Grove House", city:"Austin", location:"Tarrytown, Austin", address:"2207 Exposition Boulevard, Austin, TX 78703", price:1850000, display:"$1,850,000", beds:4,baths:4,area:3100,type:"House",purpose:"Buy", image:img("photo-1600047509807-ba8f99d2cdde"), gallery:[img("photo-1600047509807-ba8f99d2cdde",1600),img("photo-1600210492486-724fe5c67fb0",1600),img("photo-1600566753051-f0b89df2dd90",1600)], description:"A light-filled Texas family house designed around a lush central garden, with peaceful rooms and inviting shared spaces.", amenities:["Central courtyard","Study","Solar power","Covered deck","2-car garage","Quiet street"] },
  { id:4, name:"Skyline Atelier", city:"New York", location:"Tribeca, New York", address:"56 Leonard Street, New York, NY 10013", price:12500000, display:"$12,500,000", beds:4,baths:5,area:3550,type:"Penthouse",purpose:"Buy", image:img("photo-1600566753086-00f18fb6b3ea"), gallery:[img("photo-1600566753086-00f18fb6b3ea",1600),img("photo-1600607688969-a5bfcd646154",1600),img("photo-1618221195710-dd6b41faaea6",1600)], description:"A sophisticated Manhattan penthouse above the city with panoramic skyline views, gallery-like interiors and impeccable detailing.", amenities:["Skyline views","Private elevator","Roof terrace","Wine room","Concierge","Private parking"] },
  { id:5, name:"Pacific Palisades House", city:"Los Angeles", location:"Pacific Palisades, Los Angeles", address:"712 Via de la Paz, Pacific Palisades, CA 90272", price:19000, display:"$19,000", suffix:"/ month", beds:3,baths:3,area:2400,type:"House",purpose:"Rent", image:img("photo-1600566752355-35792bedcfea"), gallery:[img("photo-1600566752355-35792bedcfea",1600),img("photo-1600210491892-03d54c0aaf87",1600),img("photo-1600566752229-250ed79470e8",1600)], description:"A serene, fully furnished California home near the coast, balancing timeless materials with contemporary comfort.", amenities:["Furnished","Garden patio","Housekeeping","Ocean breeze","2-car garage","Pet friendly"] },
  { id:6, name:"Desert Palm House", city:"Scottsdale", location:"Paradise Valley, Scottsdale", address:"6720 East Valley Vista Lane, Scottsdale, AZ 85253", price:3250000, display:"$3,250,000", beds:4,baths:4,area:3650,type:"Villa",purpose:"Buy", image:img("photo-1605146769289-440113cc3d00"), gallery:[img("photo-1605146769289-440113cc3d00",1600),img("photo-1600585152915-d208bec867a1",1600),img("photo-1600566753190-17f0baa2a6c3",1600)], description:"Contemporary desert living with broad overhangs, airy interiors and a private garden made for unhurried weekends.", amenities:["Plunge pool","Desert garden","Family lounge","Solar power","3-car garage","Gated entry"] },
  { id:7, name:"The Pearl Loft", city:"Portland", location:"Pearl District, Portland", address:"1025 Northwest Couch Street, Portland, OR 97209", price:8500, display:"$8,500", suffix:"/ month", beds:3,baths:3,area:2050,type:"Apartment",purpose:"Rent", image:img("photo-1600607688960-e095ff83135c"), gallery:[img("photo-1600607688960-e095ff83135c",1600),img("photo-1600566753104-685f4f24cb4d",1600),img("photo-1600607687920-4e2a09cf159d",1600)], description:"A characterful loft with warm timber, crafted details and leafy views in Portland’s most sought-after neighborhood.", amenities:["Furnished","Balcony","Fitness center","Concierge","2-car parking","Pet friendly"] },
  { id:8, name:"Sea Glass Apartment", city:"Miami", location:"South of Fifth, Miami Beach", address:"300 South Pointe Drive, Miami Beach, FL 33139", price:14000, display:"$14,000", suffix:"/ month", beds:3,baths:4,area:2300,type:"Apartment",purpose:"Rent", image:img("photo-1600566753190-17f0baa2a6c3"), gallery:[img("photo-1600566753190-17f0baa2a6c3",1600),img("photo-1600210492486-724fe5c67fb0",1600),img("photo-1600607688969-a5bfcd646154",1600)], description:"A calm coastal apartment shaped by soft light, natural textures and relaxed indoor-outdoor living.", amenities:["Ocean view","Furnished","Terrace","Doorman","2-car parking","Beach access"] },
  { id:9, name:"SoHo Penthouse", city:"New York", location:"SoHo, New York", address:"40 Mercer Street, New York, NY 10013", price:5950000, display:"$5,950,000", beds:4,baths:5,area:4800,type:"Penthouse",purpose:"Buy", image:img("photo-1613490493576-7fde63acd811"), gallery:[img("photo-1613490493576-7fde63acd811",1600),img("photo-1600566753086-00f18fb6b3ea",1600),img("photo-1600607688960-e095ff83135c",1600)], description:"A sprawling downtown penthouse wrapped in terraces, combining expansive entertaining areas with private, restful suites.", amenities:["Wraparound terrace","Private elevator","Media room","Plunge pool","3-car parking","Concierge"] }
];

const locations = [
  ["Los Angeles","2 curated homes","photo-1600585154340-be6161a56a0c"],["Austin","1 curated home","photo-1600047509807-ba8f99d2cdde"],["Scottsdale","1 curated home","photo-1605146769289-440113cc3d00"],
  ["New York","2 curated homes","photo-1600566753086-00f18fb6b3ea"],["Miami","1 curated home","photo-1600566753190-17f0baa2a6c3"],["Portland","1 curated home","photo-1600607688960-e095ff83135c"]
];
const agents = [
  {name:"Olivia Bennett",role:"Senior Property Advisor",phone:"+1 (310) 555-0124",email:"olivia@estatenest.com",image:img("photo-1494790108377-be9c29b29330",700)},
  {name:"James Carter",role:"Luxury Homes Specialist",phone:"+1 (212) 555-0168",email:"james@estatenest.com",image:img("photo-1560250097-0b93528c311a",700)},
  {name:"Sophie Morgan",role:"Leasing & Relocation Lead",phone:"+1 (305) 555-0192",email:"sophie@estatenest.com",image:img("photo-1580489944761-15a19d654956",700)}
];
const testimonials = [
  {quote:"EstateNest understood that we weren’t just buying square footage. They found us a home that genuinely fits the way our family lives.",name:"Emma & Daniel Brooks",detail:"Homeowners in Los Angeles",image:img("photo-1534528741775-53994a69daeb",300)},
  {quote:"Every detail was handled with clarity and care. From the first viewing to the final paperwork, the experience felt refreshingly human.",name:"Madison Reed",detail:"Relocated to Austin",image:img("photo-1531123897727-8f129e1688ce",300)},
  {quote:"Our advisor’s market knowledge was exceptional. We sold confidently, at the right price, without any of the usual uncertainty.",name:"Henry Collins",detail:"Seller in New York",image:img("photo-1500648767791-00dcc994a43e",300)}
];
const icons = {
  bed:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 18v-7m18 7v-5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v5m3-7V8a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3M2 18h20"/></svg>`,
  bath:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Zm2 0V6a3 3 0 0 1 6 0v1M2 12h20M7 19l-1 2m11-2 1 2"/></svg>`,
  area:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>`,
  heart:`<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z"/></svg>`,
  check:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m5 12 4 4L19 6"/></svg>`,
  shield:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  user:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
  price:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 12 12 20 4 12V4h8l8 8Z"/><circle cx="9" cy="9" r="1"/></svg>`
};

let favourites = new Set(JSON.parse(localStorage.getItem("estateNestWishlist") || "[]"));
let activeType = "All";
let filters = {};
let testimonialIndex = 0;
let toastTimer;
const grid = document.querySelector("#property-grid");
const formatCount = n => `${n} ${n === 1 ? "property" : "properties"} found`;

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function getFilteredProperties() {
  return properties.filter(p => {
    const locationMatch = !filters.location || `${p.city} ${p.location}`.toLowerCase().includes(filters.location.toLowerCase());
    return (activeType === "All" || p.type === activeType) && locationMatch && (!filters.type || p.type === filters.type) &&
      (!filters.purpose || p.purpose === filters.purpose) && (!filters.min || p.price >= filters.min) && (!filters.max || p.price <= filters.max);
  });
}
function renderProperties() {
  const matches = getFilteredProperties();
  document.querySelector("#results-count").textContent = formatCount(matches.length);
  document.querySelector("#clear-filters").hidden = !Object.keys(filters).length && activeType === "All";
  document.querySelector("#empty-state").hidden = matches.length > 0;
  grid.innerHTML = matches.map(p => `
    <article class="property-card">
      <div class="property-image"><img src="${p.image}" alt="${p.name} in ${p.city}" loading="lazy" />
        <span class="property-tag">For ${p.purpose}</span>
        <button class="wishlist ${favourites.has(p.id) ? "active" : ""}" data-wishlist="${p.id}" aria-label="${favourites.has(p.id) ? "Remove from" : "Add to"} wishlist">${icons.heart}</button>
      </div>
      <div class="property-body">
        <p class="property-location">${p.location}</p><h3 class="property-title">${p.name}</h3>
        <p class="property-price">${p.display} ${p.suffix ? `<small>${p.suffix}</small>` : ""}</p>
        <div class="property-specs"><span>${icons.bed}${p.beds} beds</span><span>${icons.bath}${p.baths} baths</span><span>${icons.area}${p.area.toLocaleString()} ft²</span></div>
        <div class="card-footer"><span class="property-type">${p.type}</span><button class="view-details" data-details="${p.id}">View details →</button></div>
      </div>
    </article>`).join("");
}
function setFilters(next = {}) {
  filters = next;
  renderProperties();
}
function toggleWishlist(id) {
  favourites.has(id) ? favourites.delete(id) : favourites.add(id);
  localStorage.setItem("estateNestWishlist", JSON.stringify([...favourites]));
  renderProperties();
  showToast(favourites.has(id) ? "Saved to your wishlist" : "Removed from your wishlist");
}

let modalProperty, galleryIndex = 0;
function renderGallery() {
  const photo = modalProperty.gallery[galleryIndex];
  document.querySelector("#modal-gallery-image").src = photo;
  document.querySelector(".gallery-count").textContent = `${galleryIndex + 1} / ${modalProperty.gallery.length}`;
}
function openProperty(id) {
  modalProperty = properties.find(p => p.id === id);
  galleryIndex = 0;
  const modal = document.querySelector("#property-modal");
  document.querySelector("#modal-content").innerHTML = `
    <div class="gallery"><img id="modal-gallery-image" src="${modalProperty.gallery[0]}" alt="${modalProperty.name} gallery image" />
      <button class="gallery-prev" aria-label="Previous image">←</button><button class="gallery-next" aria-label="Next image">→</button><span class="gallery-count">1 / ${modalProperty.gallery.length}</span>
    </div>
    <div class="modal-body"><div class="modal-top"><div><p class="eyebrow">For ${modalProperty.purpose} · ${modalProperty.type}</p><h2 id="modal-title">${modalProperty.name}</h2><p class="modal-address">${modalProperty.address}</p></div><p class="modal-price">${modalProperty.display} ${modalProperty.suffix || ""}</p></div>
      <div class="modal-grid"><div class="modal-main"><p class="modal-description">${modalProperty.description}</p>
        <div class="modal-section"><h3>Property specifications</h3><div class="spec-grid"><div class="spec-item">Bedrooms<strong>${modalProperty.beds}</strong></div><div class="spec-item">Bathrooms<strong>${modalProperty.baths}</strong></div><div class="spec-item">Interior area<strong>${modalProperty.area.toLocaleString()} ft²</strong></div><div class="spec-item">Property type<strong>${modalProperty.type}</strong></div></div></div>
        <div class="modal-section"><h3>Amenities</h3><div class="amenity-grid">${modalProperty.amenities.map(a=>`<span>✓ &nbsp;${a}</span>`).join("")}</div></div>
        <div class="modal-section"><h3>Location</h3><p class="modal-description">${modalProperty.address}. Well connected to established schools, everyday essentials and the city’s key business districts.</p></div>
      </div>
      <form class="enquiry-box" id="enquiry-form" novalidate><h3>Interested in this home?</h3><p>Share your details and a dedicated advisor will contact you shortly.</p><input name="name" required placeholder="Your name" /><input name="email" type="email" required placeholder="Email address" /><input name="phone" required placeholder="Phone number" /><textarea name="message" rows="3" placeholder="I would like to arrange a viewing."></textarea><button class="btn btn-light" type="submit">Contact agent</button><p class="enquiry-status" role="status"></p></form></div>
    </div>`;
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); document.body.classList.add("modal-open");
  document.querySelector(".modal-close").focus();
}
function closeModal() {
  const modal = document.querySelector("#property-modal");
  modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); document.body.classList.remove("modal-open");
}

function renderLocations() {
  document.querySelector("#location-grid").innerHTML = locations.map(([name,count,photo]) => `<button class="location-card" data-location="${name}"><img src="${img(photo)}" alt="${name} property" loading="lazy"><span class="location-info"><span><strong>${name}</strong><small>${count}</small></span><span>↗</span></span></button>`).join("");
}
function renderBenefits() {
  const benefits = [["Verified Properties","Every listing is carefully reviewed for accuracy and ownership.",icons.shield],["Trusted Agents","Experienced local advisors who put your interests first.",icons.user],["Transparent Pricing","Clear guidance and no surprises at any stage of your journey.",icons.price],["Personalized Assistance","Thoughtful support tailored to your priorities and pace.",icons.check]];
  document.querySelector("#benefit-list").innerHTML = benefits.map(([title,copy,icon])=>`<div class="benefit"><span class="benefit-icon">${icon}</span><div><h3>${title}</h3><p>${copy}</p></div></div>`).join("");
}
function renderAgents() {
  document.querySelector("#agent-grid").innerHTML = agents.map((a,i)=>`<article class="agent-card"><div class="agent-photo"><img src="${a.image}" alt="${a.name}" loading="lazy"></div><div class="agent-info"><h3>${a.name}</h3><span class="agent-role">${a.role}</span><div class="agent-contact"><a href="tel:${a.phone.replaceAll(" ","")}">${a.phone}</a><a href="mailto:${a.email}">Email</a></div><button class="agent-btn" data-agent="${i}">View profile</button></div></article>`).join("");
}
function renderTestimonial() {
  const t = testimonials[testimonialIndex];
  document.querySelector("#testimonial-card").innerHTML = `<div><span class="quote-mark">“</span><p class="testimonial-quote">${t.quote}</p></div><div class="client"><img src="${t.image}" alt="${t.name}"><div><strong>${t.name}</strong><span>${t.detail}</span></div></div>`;
}
function validEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }

document.addEventListener("click", e => {
  const target = e.target.closest("button,a");
  if (!target) return;
  if (target.matches("[data-wishlist]")) toggleWishlist(Number(target.dataset.wishlist));
  if (target.matches("[data-details]")) openProperty(Number(target.dataset.details));
  if (target.matches("[data-close-modal]")) closeModal();
  if (target.matches(".gallery-prev")) { galleryIndex=(galleryIndex-1+modalProperty.gallery.length)%modalProperty.gallery.length; renderGallery(); }
  if (target.matches(".gallery-next")) { galleryIndex=(galleryIndex+1)%modalProperty.gallery.length; renderGallery(); }
  if (target.matches(".filter")) {
    activeType=target.dataset.type; document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===target)); renderProperties();
  }
  if (target.matches("[data-location]")) {
    setFilters({location:target.dataset.location}); activeType="All"; document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.type==="All")); document.querySelector("#properties").scrollIntoView();
  }
  if (target.matches("#clear-filters,.empty-state button")) {
    setFilters({}); activeType="All"; document.querySelector("#property-search").reset(); document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.type==="All"));
  }
  if (target.matches("[data-purpose]")) { document.querySelector("#search-purpose").value=target.dataset.purpose; setFilters({purpose:target.dataset.purpose}); }
  if (target.matches("[data-subject]")) document.querySelector('[name="subject"]').value=target.dataset.subject;
  if (target.matches(".menu-toggle")) { const nav=document.querySelector(".nav-links"); const open=nav.classList.toggle("open"); target.setAttribute("aria-expanded",open); }
  if (target.closest(".nav-links") && target.tagName==="A") { document.querySelector(".nav-links").classList.remove("open"); document.querySelector(".menu-toggle").setAttribute("aria-expanded","false"); }
  if (target.matches(".nav-login")) showToast("Member accounts are opening soon. Join The Nest Edit for updates.");
  if (target.matches("[data-agent]")) showToast(`${agents[target.dataset.agent].name} is available — call or email to connect.`);
  if (target.matches("#testimonial-prev")) { testimonialIndex=(testimonialIndex-1+testimonials.length)%testimonials.length;renderTestimonial(); }
  if (target.matches("#testimonial-next")) { testimonialIndex=(testimonialIndex+1)%testimonials.length;renderTestimonial(); }
});
document.querySelector("#property-search").addEventListener("submit", e => {
  e.preventDefault();
  const min=Number(document.querySelector("#min-price").value)||0, max=Number(document.querySelector("#max-price").value)||0;
  if (min && max && min > max) { showToast("Maximum price must be greater than minimum price."); return; }
  activeType="All"; document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.type==="All"));
  setFilters({location:document.querySelector("#search-location").value.trim(),type:document.querySelector("#search-type").value,purpose:document.querySelector("#search-purpose").value,min,max});
  document.querySelector("#properties").scrollIntoView(); showToast(`${getFilteredProperties().length} matching homes found`);
});
document.querySelector("#contact-form").addEventListener("submit", e => {
  e.preventDefault(); const form=e.currentTarget; const fields=[...form.querySelectorAll("[required]")]; fields.forEach(f=>f.classList.remove("invalid"));
  const invalid=fields.filter(f=>!f.value.trim() || (f.type==="email"&&!validEmail(f.value)) || (f.name==="message"&&f.value.trim().length<10));
  if (invalid.length) { invalid.forEach(f=>f.classList.add("invalid")); invalid[0].focus(); form.querySelector(".form-status").textContent="Please complete the highlighted fields correctly."; return; }
  form.querySelector(".form-status").textContent="Thank you. An EstateNest advisor will be in touch within one business day."; form.reset();
});
document.querySelector("#newsletter-form").addEventListener("submit", e => {
  e.preventDefault(); const input=e.currentTarget.querySelector("input"); const status=document.querySelector(".newsletter-status");
  if (!validEmail(input.value)) { status.textContent="Please enter a valid email address."; input.focus(); return; }
  status.textContent="Welcome to The Nest Edit."; input.value="";
});
document.querySelector("#property-modal").addEventListener("submit", e => {
  if (e.target.id!=="enquiry-form") return; e.preventDefault(); const form=e.target, email=form.elements.email;
  if (!form.elements.name.value.trim() || !validEmail(email.value) || !form.elements.phone.value.trim()) { form.querySelector(".enquiry-status").textContent="Please add your name, a valid email and phone number."; return; }
  form.querySelector(".enquiry-status").textContent=`Thank you. We'll contact you about ${modalProperty.name} shortly.`; form.reset();
});
document.addEventListener("keydown", e => { if(e.key==="Escape") closeModal(); if(!document.querySelector("#property-modal").classList.contains("open"))return; if(e.key==="ArrowLeft"){galleryIndex=(galleryIndex-1+modalProperty.gallery.length)%modalProperty.gallery.length;renderGallery()} if(e.key==="ArrowRight"){galleryIndex=(galleryIndex+1)%modalProperty.gallery.length;renderGallery()} });

renderProperties(); renderLocations(); renderBenefits(); renderAgents(); renderTestimonial();
