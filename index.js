const services = [
    {name: "Johny Motions", category:"Salon", location: "Pioneer", contact: "0712345678"},
    {name: "Divine", category:"Spa", location: "Action", contact: "0714563210"},
    {name: "Daisora", category:"Vintage Store", location: "Elgon View", contact: "07132568992"}
];

const form = document.getElementById("form");
const results = document.getElementById("resultsList");

function displayServices(list) {
    resultsList.innerHTML = "";

    list.forEach((service) => {
        const li = document.createElement("li")
        li.innerHTML = `
        <div>
        <h3>Service Name: ${service.name}</h3>
        <p>Category: ${service.category}</p>
        <p>Location: ${service.location}</p>
        <p>Contact: ${service.contact}</p>
        </div>
        `
        resultsList.appendChild(li);
    });
}
displayServices(services);

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const input = document.getElementById("searchInput").value.trim();
    const location = document.getElementById("location").value;

    const filtered = services.filter(service => {
        const matchesSearch =
        service.name.toLowerCase().includes(input.toLowerCase()) || 
        service.category.toLowerCase().includes(input.toLowerCase());

        const matchesLocation =
        location === "" || service.location === location

        return matchesSearch && matchesLocation;
    });

    if (filtered.length === 0){
        results.innerHTML = `
        <p>No services found</p>
        `;
        return;
    }

displayServices(filtered);
});









