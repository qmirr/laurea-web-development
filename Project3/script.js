
// Get the HTML elements using jQuery
const stationSelect = $("#station");
const searchInput = $("#search");
const searchButton = $("#search-button");
const trainList = $("#train-list");
const message = $("#message");
const stationName = $("#station-name");

// Store the trains received from the API
let trains = [];

// Load trains from Digitraffic API using jQuery AJAX
function getTrains() {
    const stationCode = stationSelect.val();

    message.text("Loading train information...");
    trainList.empty();

    stationName.text("Station: " +
        $("#station option:selected").text());

    // API address for the selected station
    const url = "https://rata.digitraffic.fi/api/v1/live-trains/station/"
        + stationCode
        + "?arrived_trains=5&arriving_trains=10"
        + "&departed_trains=5&departing_trains=10"
        + "&include_nonstopping=false"
        + "&train_categories=Commuter,Long-distance";

    // Make an AJAX request using jQuery
    $.ajax({
        url: url,
        method: "GET",
        dataType: "json",

        // Save and display the received train data
        success: function(data) {
            trains = data;
            displayTrains();
        },

        // Show an error message if the request fails
        error: function(error) {
            trains = [];
            message.text(
                "Could not load trains. Please try again later."
            );
            trainList.empty();
            console.log(error);
        }
    });
}

// Display trains on the page
function displayTrains() {
    trainList.empty();

    // Get the search text using jQuery
    const searchText = searchInput.val().toLowerCase().trim();

    // Filter trains by train number or commuter line
    const filteredTrains = trains.filter(function(train) {
        const number = String(train.trainNumber || "");
        const line = String(train.commuterLineID || "");

        return number.includes(searchText) ||
            line.toLowerCase().includes(searchText);
    });

    let displayedCount = 0;

    // Create a card for each train
    filteredTrains.forEach(function(train) {
        const stationCode = stationSelect.val();

        // Find this station's timetable rows
        const rows = train.timeTableRows || [];

        const stationRows = rows.filter(function(row) {
            return row.stationShortCode === stationCode &&
                (row.type === "DEPARTURE" || row.type === "ARRIVAL");
        });

        // Prefer the departure time when available
        const timetable = stationRows.find(function(row) {
            return row.type === "DEPARTURE";
        }) || stationRows[0];

        if (!timetable) {
            return;
        }

        // Format the scheduled time
        const time = new Date(timetable.scheduledTime);

        const formattedTime = time.toLocaleTimeString("fi-FI", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Helsinki"
        });

        // Create the train card using jQuery
        const card = $("<div>").addClass("train-card");

        const title = $("<h3>").text(
            "Train " + train.trainNumber
        );

        const line = $("<p>").text(
            "Train line: " +
            (train.commuterLineID || train.trainType || "Other")
        );

        const type = $("<p>").text(
            timetable.type === "DEPARTURE"
                ? "Departure"
                : "Arrival"
        );

        const timeText = $("<p>").text(
            "Scheduled time: " + formattedTime
        );

        const delay = $("<p>").addClass("delay");

        // Show delay information when it is available
        if (timetable.differenceInMinutes !== undefined &&
            timetable.differenceInMinutes !== null) {

            const delayMinutes = timetable.differenceInMinutes;

            if (delayMinutes > 0) {
                delay.text("Delay: " + delayMinutes + " minutes");
            } else if (delayMinutes < 0) {
                delay.text("Early: " +
                    Math.abs(delayMinutes) + " minutes");
            } else {
                delay.text("On time");
            }

        } else {
            delay.text("Delay information unavailable");
        }

        // Add information to the card using jQuery
        card.append(title, line, type, timeText, delay);

        // Add the card to the train list
        trainList.append(card);

        displayedCount++;
    });

    // Show a message if no trains were found
    if (displayedCount === 0) {
        message.text("No trains found. Try another search.");
    } else {
        message.text(displayedCount + " trains found.");
    }
}

// Add event listeners using jQuery
searchButton.on("click", getTrains);

stationSelect.on("change", getTrains);

searchInput.on("input", displayTrains);

// Load train information when the page opens
getTrains();
