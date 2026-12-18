async function loadData(searchInput = "", selectionName) {
    try {
        let { data, error } = await _supabase
            .from("People")
            .select("*")
            .order("PersonID", { ascending: true });

        if (selectionName == "Name") {
            data = data.filter(people => people.Name.toUpperCase().includes(searchInput.toUpperCase()));
        } else if (selectionName == "LicenseNumber") {
            data = data.filter(people => people.LicenseNumber.toUpperCase().includes(searchInput.toUpperCase()));
        }

        const tableBody = document.getElementById("results");
        tableBody.innerHTML = "";
        document.getElementById("people-result-title").classList.remove("hidden");
        document.getElementById("people-result-table").classList.remove("hidden");


        data.forEach(people => {
            const row = document.createElement("div");
            row.classList.add("result-row");

            row.innerHTML = `
                <p><span class="row-mobile-span">PersonID:</span> ${people.PersonID}</p>
                <p><span class="row-mobile-span">Name:</span> ${people.Name}</p>
                <p><span class="row-mobile-span">Address:</span> ${people.Address}</p>
                <p><span class="row-mobile-span">Date of Birth:</span> ${people.DOB}</p>
                <p><span class="row-mobile-span">License Number:</span> ${people.LicenseNumber}</p>
                <p><span class="row-mobile-span">Expiry Date:</span> ${people.ExpiryDate}</p>
                `;
            tableBody.appendChild(row);
        });

        if (data.length === 0) {
            searchMessage.textContent = "No result found";

            const emptyRow = document.createElement("div");
            emptyRow.classList.add("result-row");
            emptyRow.classList.add("people-row-format");

            const errorMessage = document.createElement("p");
            errorMessage.textContent = "No result found!";
            document.getElementById("message").classList.remove("hidden");
            document.getElementById("message").classList.add("error-message-warning");

            emptyRow.appendChild(errorMessage);

            tableBody.appendChild(emptyRow);

        } else {
            document.getElementById("results").focus();
            searchMessage.textContent = "Search successful";

            document.getElementById("message").classList.remove("error-message-warning");
            document.getElementById("message").classList.add("success-message-warning");

            document.getElementById("name").classList.remove("error-border-warning");
            document.getElementById("license").classList.remove("error-border-warning");
        }

    } catch (error) {
        console.error("Error fetching data:", error.message);
    }
}
async function search() {

    searchMessage.textContent = "";

    try {
        const searchInputName = document.getElementById("name").value.trim();
        const searchInputLicenseNumber = document.getElementById("license").value.trim().toUpperCase();
       
        document.getElementById("name").classList.remove("error-border-warning");
        document.getElementById("license").classList.remove("error-border-warning");
        document.getElementById("people-result-title").classList.add("hidden");
        document.getElementById("people-result-table").classList.add("hidden");

        if (searchInputName == "" && searchInputLicenseNumber == "") {

            document.getElementById("results").innerHTML = "";

            document.getElementById("message").classList.remove("success-message-warning");
            document.getElementById("message").classList.add("error-message-warning");
            searchMessage.textContent = "Error: Please enter a name or license number";

            document.getElementById("name").classList.add("error-border-warning");
            document.getElementById("license").classList.add("error-border-warning");

        } else if (searchInputName != "" && searchInputLicenseNumber != "") {
            
            document.getElementById("message").classList.remove("success-message-warning");
            document.getElementById("message").classList.add("error-message-warning");
            searchMessage.textContent = "Error: Both input fields cannot be used";

            document.getElementById("name").classList.add("error-border-warning");
            document.getElementById("license").classList.add("error-border-warning");

        } else {

            if (searchInputName == "") {
                document.getElementById("license").classList.remove("error-border-warning");
                await loadData(searchInputLicenseNumber, "LicenseNumber");

            } else {
                document.getElementById("name").classList.remove("error-border-warning");
                await loadData(searchInputName, "Name");

            }
        }

    } catch (error) {
        console.error("Error fetching data:", error.message);
    }
}

document.getElementById("submit").addEventListener("click", search)

const searchMessage = document.getElementById("message");

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("name")?.focus();
});