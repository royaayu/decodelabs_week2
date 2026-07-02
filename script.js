document.addEventListener("DOMContentLoaded", () => {
  const fromCity = document.getElementById("from-city");
  const toCity = document.getElementById("to-city");
  const distanceDisplay = document.getElementById("distance-display");
  const modeOptions = document.getElementById("mode-options");
  const oneWayBtn = document.getElementById("oneway");
  const roundTripBtn = document.getElementById("roundtrip");
  const calculateBtn = document.getElementById("calculate-btn");
  const priceResult = document.getElementById("price-result");
  const fareDetails = document.getElementById("fare-details");
  const totalPriceEl = document.getElementById("total-price");
  const bookNowBtn = document.getElementById("book-now-btn");

  let currentTripType = "oneway";
  let selectedMode = null;

  const travelModes = [
    {
      id: "auto",
      name: "Auto",
      icon: "🛺",
      maxDist: 30,
      baseRate: 8,
      desc: "Short hops",
    },
    {
      id: "cab",
      name: "Cab",
      icon: "🚕",
      maxDist: 500,
      baseRate: 12,
      desc: "Comfort rides",
    },
    {
      id: "train",
      name: "Train",
      icon: "🚂",
      maxDist: 1000,
      baseRate: 6,
      desc: "Scenic rail",
    },
    {
      id: "flight",
      name: "Flight",
      icon: "✈️",
      maxDist: 2500,
      baseRate: 18,
      desc: "Fast travel",
    },
  ];

  // Approximate distances between cities
  const distances = {
    "Delhi-Mumbai": 1400,
    "Delhi-Bangalore": 2150,
    "Delhi-Chennai": 2200,
    "Delhi-Kolkata": 1500,
    "Delhi-Hyderabad": 1600,
    "Mumbai-Bangalore": 1000,
    "Mumbai-Chennai": 1300,
    "Mumbai-Kolkata": 2000,
    "Mumbai-Hyderabad": 700,
    "Bangalore-Chennai": 350,
    "Bangalore-Kolkata": 1800,
    "Bangalore-Hyderabad": 570,
    "Chennai-Kolkata": 1700,
    "Chennai-Hyderabad": 630,
    "Kolkata-Hyderabad": 1500,
  };

  function getDistance(from, to) {
    const key1 = `${from}-${to}`;
    const key2 = `${to}-${from}`;
    return distances[key1] || distances[key2] || 800; // default fallback
  }

  function renderModes(distance) {
    modeOptions.innerHTML = "";
    let available = false;

    travelModes.forEach((mode) => {
      if (distance <= mode.maxDist) {
        available = true;
        const card = document.createElement("div");
        card.className = `mode-card ${selectedMode === mode.id ? "active" : ""}`;
        card.innerHTML = `
                    <div style="font-size: 2.8rem; margin-bottom: 8px;">${mode.icon}</div>
                    <h4>${mode.name}</h4>
                    <p style="font-size: 0.9rem; color: #666;">${mode.desc}</p>
                `;
        card.onclick = () => {
          selectedMode = mode.id;
          renderModes(distance);
        };
        modeOptions.appendChild(card);
      }
    });

    if (!available) {
      modeOptions.innerHTML = `<p style="color:#888; padding:1rem;">No suitable transport for this distance.</p>`;
    }
  }

  function updateDistance() {
    const from = fromCity.value;
    const to = toCity.value;
    if (from === to) {
      distanceDisplay.textContent = "Please select different cities";
      modeOptions.innerHTML = "";
      return;
    }
    const dist = getDistance(from, to);
    distanceDisplay.textContent = `${dist} km`;
    renderModes(dist);
  }

  // Event listeners
  fromCity.addEventListener("change", updateDistance);
  toCity.addEventListener("change", updateDistance);

  oneWayBtn.addEventListener("click", () => {
    currentTripType = "oneway";
    oneWayBtn.classList.add("active");
    roundTripBtn.classList.remove("active");
  });

  roundTripBtn.addEventListener("click", () => {
    currentTripType = "roundtrip";
    roundTripBtn.classList.add("active");
    oneWayBtn.classList.remove("active");
  });

  function calculateFare(distance, modeId, passengers) {
    const mode = travelModes.find((m) => m.id === modeId);
    if (!mode) return null;

    let price = distance * mode.baseRate;
    if (currentTripType === "roundtrip") price = price * 2 * 0.9;

    return {
      mode: mode.name,
      distance: distance,
      total: Math.round(price * passengers),
      type: currentTripType,
    };
  }

  calculateBtn.addEventListener("click", () => {
    const from = fromCity.value;
    const to = toCity.value;
    const passengers =
      parseInt(document.getElementById("passengers").value) || 1;
    const distance = getDistance(from, to);

    if (!selectedMode) {
      alert("Please select a travel mode.");
      return;
    }

    const result = calculateFare(distance, selectedMode, passengers);
    if (result) {
      fareDetails.innerHTML = `
                <p><strong>Mode:</strong> ${result.mode}</p>
                <p><strong>Distance:</strong> ${result.distance} km</p>
                <p><strong>Trip:</strong> ${result.type === "roundtrip" ? "Round Trip (10% discount)" : "One Way"}</p>
                <p><strong>Passengers:</strong> ${passengers}</p>
            `;
      totalPriceEl.textContent = `₹${result.total}`;
      priceResult.classList.remove("hidden");
      priceResult.scrollIntoView({ behavior: "smooth" });
    }
  });

  bookNowBtn.addEventListener("click", () => {
    alert("🎉 Booking confirmed! Thank you for choosing Wanderlust Travels.");
  });

  // Render destinations
  function renderDestinations() {
    const destGrid = document.getElementById("dest-grid");
    const destinations = [
      {
        name: "Kerala Backwaters",
        img: "https://picsum.photos/id/1015/400/250",
        desc: "Serene houseboat escapes",
      },
      {
        name: "Ladakh Mountains",
        img: "https://picsum.photos/id/1016/400/250",
        desc: "High altitude adventure",
      },
      {
        name: "Goa Beaches",
        img: "https://picsum.photos/id/133/400/250",
        desc: "Sun, sand & sea",
      },
      {
        name: "Rajasthan Heritage",
        img: "https://picsum.photos/id/201/400/250",
        desc: "Royal palaces & forts",
      },
      {
        name: "Andaman Islands",
        img: "https://picsum.photos/id/251/400/250",
        desc: "Crystal clear waters",
      },
      {
        name: "Himachal Valleys",
        img: "https://picsum.photos/id/292/400/250",
        desc: "Snow-capped mountains",
      },
    ];

    destGrid.innerHTML = "";
    destinations.forEach((dest) => {
      const card = document.createElement("div");
      card.className = "dest-card";
      card.innerHTML = `
                <img src="${dest.img}" alt="${dest.name}">
                <div class="dest-info">
                    <h4>${dest.name}</h4>
                    <p>${dest.desc}</p>
                    <button class="cta-button" style="margin-top: 1rem; padding: 0.6rem 1.5rem; font-size: 0.95rem;">Explore</button>
                </div>
            `;
      destGrid.appendChild(card);
    });
  }

  // Initialize
  updateDistance();
  renderDestinations();
});
