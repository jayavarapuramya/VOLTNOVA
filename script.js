const stations = [
    {
    name: "EV Charging Point",
    type: "AC",
    power: "7.2 kW",
    price: "Rs8 per kWh"
},
    {
        name: "Fast Charging Station",
        type: "DC",
        power: "30 kW",
        price: "Rs15 per kWh"
        
    },
    {
        name: "Public Charging Station",
        type: "AC",
        power: "3.3 kW",
         price: "Rs9 per kWh"
    },
    {
        name: "Highway Fast Charger",
        type: "DC",
        power: "60 kW",
         price: "Rs18 per kWh"
    }
];

function searchStations() {
 

    let location = document.getElementById("locationInput").value;

    let chargerType = document.getElementById("chargerType").value;

    let results = document.getElementById("results");

    if (location.trim() === "") {
        results.innerHTML = "Please enter your location.";
        return;
    }

    let filteredStations = stations.filter(function(station) {
        return chargerType === "All" || station.type === chargerType;
    });

    let output = `<h3>Charging Stations near ${location}</h3>`;

    if (filteredStations.length === 0) {
        output += "<p>No matching stations found.</p>";
    }

    filteredStations.forEach(function(station) {

        output += `
            <div class="station-card">
                <h3>${station.name}</h3>
                <p>Charger Type: ${station.type}</p>
                <p>Power: ${station.power}</p>
                <p>Price: ${station.price}</p>
            </div>
        `;
    });

    results.innerHTML = output;
}
function goToSearch() {
    document.getElementById("locationInput").scrollIntoView({
        behavior: "smooth"
    });
}
function calculateCost() {

    let units = document.getElementById("units").value;

    let rate = document.getElementById("rate").value;

    let result = document.getElementById("costResult");

    if (units === "" || rate === "" || Number(units) <= 0 || Number(rate) < 0) {
        result.innerHTML = "Please enter valid values.";
        return;
    }

    let totalCost = Number(units) * Number(rate);

    result.innerHTML = "Estimated Charging Cost: Rs. " + totalCost.toFixed(2);
}