// Exercise 1 and 3: Animal form and localStorage

const animalForm = document.getElementById("animalForm");
const animalName = document.getElementById("animalName");
const animalSpecies = document.getElementById("animalSpecies");
const careNote = document.getElementById("careNote");
const nameError = document.getElementById("nameError");
const speciesError = document.getElementById("speciesError");
const noteError = document.getElementById("noteError");
const formResult = document.getElementById("formResult");

animalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear previous errors
    nameError.textContent = "";
    speciesError.textContent = "";
    noteError.textContent = "";
    formResult.textContent = "";

    // Read input values
    const name = animalName.value.trim();
    const species = animalSpecies.value.trim();
    const note = careNote.value.trim();

    let valid = true;

    // Validate the form
    if (name === "") {
        nameError.textContent = "Anna eläimen nimi.";
        valid = false;
    }

    if (species === "") {
        speciesError.textContent = "Anna eläimen laji.";
        valid = false;
    }

    if (note.length < 1 || note.length > 150) {
        noteError.textContent =
            "Hoitomuistion pituuden pitää olla 1–150 merkkiä.";
        valid = false;
    }

    if (!valid) {
        return;
    }

    // Create an animal object
    const animal = {
        name: name,
        species: species,
        note: note
    };

    // Save animal to localStorage
    localStorage.setItem("ws05Animal", JSON.stringify(animal));

    formResult.textContent =
        "Eläin tallennettu: " + name + " / " + species + " / " + note;

    loadAnimal();
});

// Exercise 2: Sponsorship calculator

const sponsorForm = document.getElementById("sponsorForm");
const animalType = document.getElementById("animalType");
const yearsInput = document.getElementById("years");
const cost = document.getElementById("cost");
const discountMessage = document.getElementById("discountMessage");

sponsorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Convert values to numbers
    const annualFee = Number(animalType.value);
    const years = Number(yearsInput.value);

    discountMessage.textContent = "";

    // Validate years
    if (!Number.isInteger(years) || years < 1) {
        cost.textContent = "Anna positiivinen kokonaisluku.";
        return;
    }

    // Calculate total price
    let total = annualFee * years;

    // Apply discounts
    if (years > 2) {
        total = total * 0.8;
        discountMessage.textContent = "Saat 20 % alennuksen.";
    }

    if (years >= 5) {
        total = total - 5;
        discountMessage.textContent =
            "Saat 20 % alennuksen ja lisäksi 5 € alennuksen.";
    }

    // Display result
    cost.textContent = "Yhteensä: " + total.toFixed(2) + " €";
});

// Exercise 4: Load and remove animal

const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {
    const data = localStorage.getItem("ws05Animal");

    // Check if saved data exists
    if (data === null) {
        savedAnimal.textContent = "Ei vielä tallennettua eläintä.";
        return;
    }

    // Convert JSON into an object
    const animal = JSON.parse(data);

    // Display saved data
    savedAnimal.textContent =
        "Nimi: " + animal.name +
        "\nLaji: " + animal.species +
        "\nHoitomuistio: " + animal.note;
}

// Load animal
loadButton.addEventListener("click", loadAnimal);

// Remove saved animal
clearButton.addEventListener("click", function () {
    localStorage.removeItem("ws05Animal");
    loadAnimal();
});

// Restore data when the page opens
loadAnimal();