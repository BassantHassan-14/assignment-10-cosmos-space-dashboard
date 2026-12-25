// Navigating between links

let todayLink = document.getElementById("todayLink");
let launchesLink = document.getElementById("launchesLink");
let planetsLink = document.getElementById("planetsLink");

let todaySection = document.getElementById("today-in-space");
let launchesSection = document.getElementById("launches");
let planetsSection = document.getElementById("planets");

todayLink.addEventListener("click", function () {
  todaySection.classList.remove("hidden");
  launchesSection.classList.add("hidden");
  planetsSection.classList.add("hidden");
});

launchesLink.addEventListener("click", function () {
  todaySection.classList.add("hidden");
  launchesSection.classList.remove("hidden");
  planetsSection.classList.add("hidden");
});

planetsLink.addEventListener("click", function () {
  todaySection.classList.add("hidden");
  launchesSection.classList.add("hidden");
  planetsSection.classList.remove("hidden");
});

function activeLink(link) {
  todayLink.classList.remove("bg-blue-500/10", "text-blue-400");
  launchesLink.classList.remove("bg-blue-500/10", "text-blue-400");
  planetsLink.classList.remove("bg-blue-500/10", "text-blue-400");

  todayLink.classList.add("text-slate-300");
  launchesLink.classList.add("text-slate-300");
  planetsLink.classList.add("text-slate-300");

  link.classList.remove("text-slate-300");
  link.classList.add("bg-blue-500/10", "text-blue-400");
}

todayLink.addEventListener("click", function () {
  activeLink(todayLink);
});

launchesLink.addEventListener("click", function () {
  activeLink(launchesLink);
});

planetsLink.addEventListener("click", function () {
  activeLink(planetsLink);
});

////////////////////

//Today in Space
let apiKey = "DEMO_KEY";

function setText(id, text) {
  document.getElementById(id).innerHTML = text;
}

async function getAPOD() {
  document.getElementById("apod-loading").classList.remove("hidden");
  document.getElementById("apod-error").classList.add("hidden");
  document.getElementById("apod-image").classList.add("hidden");
  setText("apod-title", "Loading...");
  setText("apod-explanation", "Loading description...");
  setText("apod-date", "Astronomy Picture of the Day - Loading...");
  setText("apod-date-detail", "Loading...");
  setText("apod-date-info", "Loading...");
  setText("apod-copyright", "");
  try {
    let response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`,
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    let data = await response.json();
    console.log(data);
    setText("apod-title", data.title);
    setText("apod-explanation", data.explanation);
    setText("apod-date", `Astronomy Picture of the Day - ${data.date}`);
    setText("apod-date-detail", data.date);
    setText("apod-date-info", data.date);
    setText("apod-media-type", data.media_type);
    setText("apod-copyright", data.copyright || "NASA");
    if (data.media_type === "image") {
      document.getElementById("apod-image").src = data.url;
      document.getElementById("apod-image").classList.remove("hidden");
    }
  } catch (error) {
    console.log(error.message);
    document.getElementById("apod-error").classList.remove("hidden");
  }

  document.getElementById("apod-loading").classList.add("hidden");
}
getAPOD();

///////////////////////////////////

//Launches
async function getLaunches() {
  try {
    let response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    let data = await response.json();
    let launches = data.results;
    setText("launches-count", `${launches.length} Launches`);
    setText("launches-count-mobile", launches.length);
    console.log(launches);
    let featured = launches[0];
    let days = Math.ceil(
      (new Date(featured.net) - new Date()) / (1000 * 60 * 60 * 24),
    );
    if (days < 0) {
      days = 0;
    }
    let featuredImage = "./assets/images/placeholder.webp";
    if (featured.image) {
      featuredImage = featured.image.image_url;
    }

    let description = "No description";
    if (featured.mission) {
      description = featured.mission.description;
    }

    document.getElementById("featured-launch").innerHTML = `
     <div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${featured.status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${featured.name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${featured.launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${featured.rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${days}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${new Date(featured.net).toDateString()}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${new Date(featured.net).toISOString().slice(11, 16)} UTC</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${featured.pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${featured.pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
          <img src="${featuredImage}" class="w-full h-full min-h-[400px] object-cover rounded-2xl" alt="${featured.name}" />
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
    `;
    let cards = "";
    for (let i = 1; i < launches.length; i++) {
      let launch = launches[i];
      let image = "./assets/images/placeholder.webp";
      if (launch.image) {
        image = launch.image.image_url;
      }

      cards += `
         <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
            
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <img src="${image}" class="w-full h-48 object-cover" alt="${launch.name}" />
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${launch.status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${launch.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launch.launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(launch.net).toDateString()}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(launch.net).toISOString().slice(11, 16)} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launch.rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launch.pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
        `;
    }
    document.getElementById("launches-grid").innerHTML = cards;
  } catch (error) {
    console.log(error.message);
    document.getElementById("launches-grid").innerHTML =
      "Failed to load launches";
  }
}
getLaunches();

//////////////////////////////

//planets

let allPlanets = [];
async function getPlanets() {
  try {
    let response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    let data = await response.json();
    allPlanets = data.bodies;
    console.log(allPlanets);
    showCards();
    showTable();
    showPlanet("earth");
  } catch (error) {
    console.log(error.message);
  }
}

function showPlanet(id) {
  let planet = allPlanets.find(function (body) {
    return body.englishName.toLowerCase() === id;
  });

  let moons = 0;
  if (planet.moons) {
    moons = planet.moons.length;
  }

  let temp = "N/A";
  if (planet.avgTemp) {
    temp = `${Math.round(planet.avgTemp - 273.15)}°C`;
  }

  document.getElementById("planet-detail-image").src = planet.image;
  setText("planet-detail-name", planet.englishName);
  setText("planet-detail-description", planet.description);
  setText(
    "planet-distance",
    `${(planet.semimajorAxis / 1000000).toFixed(1)}M km`,
  );
  setText("planet-radius", `${planet.meanRadius} km`);
  setText(
    "planet-mass",
    `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg`,
  );
  setText("planet-density", `${planet.density} g/cm³`);
  setText("planet-orbital-period", `${planet.sideralOrbit} days`);
  setText("planet-rotation", `${planet.sideralRotation} hours`);
  setText("planet-moons", moons);
  setText("planet-gravity", `${planet.gravity} m/s²`);
  setText("planet-discoverer", planet.discoveredBy || "Known since antiquity");
  setText("planet-discovery-date", planet.discoveryDate || "Ancient");
  setText("planet-body-type", planet.type);
  setText(
    "planet-volume",
    `${planet.vol.volValue} × 10^${planet.vol.volExponent} km³`,
  );
  setText(
    "planet-perihelion",
    `${(planet.perihelion / 1000000).toFixed(1)}M km`,
  );
  setText("planet-aphelion", `${(planet.aphelion / 1000000).toFixed(1)}M km`);
  setText("planet-eccentricity", planet.eccentricity);
  setText("planet-inclination", `${planet.inclination}°`);
  setText("planet-axial-tilt", `${planet.axialTilt}°`);
  setText("planet-temp", temp);
  setText("planet-escape", `${(planet.escape / 1000).toFixed(1)} km/s`);

  setText(
    "planet-facts",
    `
  <li class="flex items-start">
    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
    <span class="text-slate-300">Mass: ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg</span>
  </li>
  <li class="flex items-start">
    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
    <span class="text-slate-300">Surface gravity: ${planet.gravity} m/s²</span>
  </li>
  <li class="flex items-start">
    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
    <span class="text-slate-300">Density: ${planet.density} g/cm³</span>
  </li>
  <li class="flex items-start">
    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
    <span class="text-slate-300">Axial tilt: ${planet.axialTilt}°</span>
  </li>
  `,
  );
}

getPlanets();


function showCards() {
  let colors = {
    mercury: "#eab308",
    venus: "#f97316",
    earth: "#3b82f6",
    mars: "#ef4444",
    jupiter: "#fb923c",
    saturn: "#facc15",
    uranus: "#06b6d4",
    neptune: "#2563eb",
  };

  let cards = "";

  for (let i = 0; i < allPlanets.length; i++) {
    let planet = allPlanets[i];
    let id = planet.englishName.toLowerCase();
    let distance = (planet.semimajorAxis / 149598023).toFixed(2);

    cards += `
      <div class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group" data-planet-id="${id}"
        onmouseover="this.style.borderColor = '${colors[id]}80'"
        onmouseout="this.style.borderColor = '#334155'">
        <div class="relative mb-3 h-24 flex items-center justify-center">
          <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform" src="./assets/images/${id}.png" alt="${planet.englishName}" />
        </div>
        <h4 class="font-semibold text-center text-sm">${planet.englishName}</h4>
        <p class="text-xs text-slate-400 text-center">${distance} AU</p>
      </div>
    `;
  }

  document.getElementById("planets-grid").innerHTML = cards;

  document.querySelectorAll(".planet-card").forEach(function (card) {
    card.addEventListener("click", function () {
      showPlanet(card.getAttribute("data-planet-id"));
    });
  });
}

// table
function showTable() {
  let colors = {
    Mercury: "#6b7280",
    Venus: "#fb923c",
    Earth: "#3b82f6",
    Mars: "#ef4444",
    Jupiter: "#fdba74",
    Saturn: "#fde047",
    Uranus: "#22d3ee",
    Neptune: "#2563eb",
  };

  let badges = {
    Terrestrial: "background-color: rgba(249, 115, 22, 0.5); color: #fed7aa",
    "Gas Giant": "background-color: rgba(168, 85, 247, 0.5); color: #e9d5ff",
    "Ice Giant": "background-color: rgba(59, 130, 246, 0.5); color: #bfdbfe",
  };

  let rows = "";
  let cell = "px-4 md:px-6 py-3 md:py-4 text-slate-300 whitespace-nowrap";

  for (let i = 0; i < allPlanets.length; i++) {
    let planet = allPlanets[i];

    let moons = 0;
    if (planet.moons) {
      moons = planet.moons.length;
    }

    let distance = (planet.semimajorAxis / 149598023).toFixed(2);
    let diameter = Math.round(planet.meanRadius * 2).toLocaleString("en-US");
    let mass =
      (planet.mass.massValue * 10 ** planet.mass.massExponent) / 5.97237e24;

    let period = `${Math.round(planet.sideralOrbit)} days`;
    if (planet.sideralOrbit >= 365) {
      period = `${(planet.sideralOrbit / 365.25).toFixed(1)} years`;
    }

    rows += `
      <tr
  style="background-color: ${planet.englishName === "Earth" ? "rgba(59, 130, 246, 0.1)" : "transparent"}"
  onmouseover="this.style.backgroundColor = '#192641'"
  onmouseout="this.style.backgroundColor = '${planet.englishName === "Earth" ? "#182543" : "transparent"}'"
>
        <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 rounded-full" style="background-color: ${colors[planet.englishName]}"></div>
            <span class="font-semibold">${planet.englishName}</span>
          </div>
        </td>
        <td class="${cell}">${distance}</td>
        <td class="${cell}">${diameter}</td>
        <td class="${cell}">${mass.toFixed(3)}</td>
        <td class="${cell}">${period}</td>
        <td class="${cell}">${moons}</td>
        <td class="${cell}">
          <span class="px-2 py-1 rounded text-xs" style="${badges[planet.type]}">${planet.type}</span>
        </td>
      </tr>
    `;
  }

  document.getElementById("planet-comparison-tbody").innerHTML = rows;
}


//sideBar
let sidebar = document.getElementById("sidebar");
let sidebarToggle = document.getElementById("sidebar-toggle");

function openSidebar() {
  sidebar.style.transform = "translateX(0)";
  sidebar.style.translate = "0";
  sidebar.style.zIndex = "50";
}

function closeSidebar() {
  sidebar.style.transform = "";
  sidebar.style.translate = "";
  sidebar.style.zIndex = "";
}

sidebarToggle.addEventListener("click", function (e) {
  e.stopPropagation();
  openSidebar();
});

document.addEventListener("click", function (e) {
  if (!sidebar.contains(e.target)) {
    closeSidebar();
  }
});

todayLink.addEventListener("click", closeSidebar);
launchesLink.addEventListener("click", closeSidebar);
planetsLink.addEventListener("click", closeSidebar);
