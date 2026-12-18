async function checkOwner() {

    document.getElementById("add-vehicle-form-title").textContent = "Select owner";

    const ownerInput = document.getElementById("owner").value.trim();
    document.getElementById("new-owner-btn").classList.add("hidden");


    if (ownerInput === "") {
        return;
    }
    const { data, error } = await _supabase
        .from("People")
        .select("*")
        .ilike("Name", `%${ownerInput}%`);


    if (!data) {
        return;
    }

    const ownerResults = document.getElementById("owner-results");

    ownerResults.innerHTML = "";


    const newOwnerBtn = document.getElementById("new-owner-btn");
    newOwnerBtn.classList.remove("hidden");


    newOwnerBtn.onclick = () => newOwnerForm(ownerInput);





    data.forEach(element => {
        const card = document.createElement("div");
        card.classList.add("owner-card");

        card.innerHTML = `
            <p><span class="checkOwner-span">PersonID: </span>${element.PersonID}</p>
            <p><span class="checkOwner-span">Name: </span>${element.Name}</p>
            <p><span class="checkOwner-span">Address: </span>${element.Address}</p>
            <p><span class="checkOwner-span">DOB: </span>${element.DOB}</p>
            <p><span class="checkOwner-span">LicenseNumber: </span>${element.LicenseNumber}</p>
            <p><span class="checkOwner-span">ExpiryDate: </span>${element.ExpiryDate}</p>
            <button type="button" class = "checkOwner-button">Select owner</button>
        `;

        card.querySelector("button").onclick = () => {
            selectOwnerForm(element);
        }

        ownerResults.appendChild(card);
    })
}

async function selectOwnerForm(element) {
    document.getElementById("add-vehicle-form-title").textContent = "Add a new vehicle";
    
    document.getElementById("rego").focus();
    document.getElementById("owner").value = element.Name;
    window.selectedOwnerID = element.PersonID;

    document.getElementById("new-owner-btn").classList.add("hidden");
    document.getElementById("check-owner-btn").classList.add("hidden");
    document.getElementById("add-vehicle-btn").classList.remove("hidden");

    document.getElementById("form-box-add-vehicle-owner").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-address").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-dob").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-license").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-expire").classList.remove("hidden");

    document.getElementById("form-box-add-vehicle-rego").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-make").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-model").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-colour").classList.remove("hidden");


    document.getElementById("owner-results").innerHTML = "";

    document.getElementById("name").value = element.Name;
    document.getElementById("name").disabled = true;
    document.getElementById("name").classList.add("disabled-field");

    document.getElementById("address").value = element.Address;
    document.getElementById("address").disabled = true;
    document.getElementById("address").classList.add("disabled-field");

    document.getElementById("dob").value = element.DOB;
    document.getElementById("dob").disabled = true;
    document.getElementById("dob").classList.add("disabled-field");

    document.getElementById("license").value = element.LicenseNumber;
    document.getElementById("license").disabled = true;
    document.getElementById("license").classList.add("disabled-field");

    document.getElementById("expire").value = element.ExpiryDate;
    document.getElementById("expire").disabled = true;
    document.getElementById("expire").classList.add("disabled-field");

    document.getElementById("owner").value = element.Name;
    document.getElementById("owner").disabled = true;
    document.getElementById("owner").classList.add("disabled-field");


}

async function addVehicle() {

    document.getElementById("message-owner").textContent = "";
    document.getElementById("message-owner").classList.remove("error-message-warning");

    rego = document.getElementById("rego").value.trim();
    make = document.getElementById("make").value.trim();
    model = document.getElementById("model").value.trim();
    colour = document.getElementById("colour").value.trim();

    document.getElementById("rego").classList.remove("error-border-warning");
    document.getElementById("make").classList.remove("error-border-warning");
    document.getElementById("model").classList.remove("error-border-warning");
    document.getElementById("colour").classList.remove("error-border-warning");

    if (!rego || !make || !model || !colour) {
        if (!rego) {
            document.getElementById("rego").classList.add("error-border-warning");
        }
        if (!make) {
            document.getElementById("make").classList.add("error-border-warning");
        }
        if (!model) {
            document.getElementById("model").classList.add("error-border-warning");
        }
        if (!colour) {
            document.getElementById("colour").classList.add("error-border-warning");
        }
        document.getElementById("message-vehicle").textContent = "Error: Fill all input fields";
        document.getElementById("message-vehicle").classList.add("error-message-warning");

        return;
    }

    const {data: existingRegistration } = await _supabase
        .from("Vehicle")
        .select("*")
        .eq("VehicleID", rego)

    if (existingRegistration.length > 0) {
        
        document.getElementById("message-vehicle").textContent = "Error: Vehicle already exists";
        document.getElementById("message-vehicle").classList.add("error-message-warning");
        document.getElementById("rego").classList.add("error-border-warning");

        return;
    }

    const ownerID = window.selectedOwnerID;

    const { data: insertedData, error: insertError } = await _supabase
        .from("Vehicle")
        .insert([
            {
                VehicleID: rego,
                Make: make,
                Model: model,
                Colour: colour,
                OwnerID: ownerID
            }
        ])
        .select()

    if (insertError) {
        return;
    }

    document.getElementById("message-vehicle").classList.remove("error-message-warning");
    document.getElementById("message-vehicle").textContent = "Vehicle added successfully";
    document.getElementById("message-vehicle").classList.add("success-message-warning");

    return;

}


async function newOwnerForm(prefilledName) {

    document.getElementById("add-vehicle-form-title").textContent = "Add new owner";

    document.getElementById("add-owner-btn").classList.remove("hidden");
    document.getElementById("check-owner-btn").classList.add("hidden");
    document.getElementById("new-owner-btn").classList.add("hidden");


    document.getElementById("rego").classList.add("hidden");
    document.getElementById("make").classList.add("hidden");
    document.getElementById("model").classList.add("hidden");
    document.getElementById("colour").classList.add("hidden");

    document.getElementById("form-box-add-vehicle-rego").classList.add("hidden");
    document.getElementById("form-box-add-vehicle-make").classList.add("hidden");
    document.getElementById("form-box-add-vehicle-model").classList.add("hidden");
    document.getElementById("form-box-add-vehicle-colour").classList.add("hidden");


    document.getElementById("form-box-add-vehicle-owner").classList.add("hidden");

    document.getElementById("form-box-add-vehicle-name").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-address").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-dob").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-license").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-expire").classList.remove("hidden");



    document.getElementById("name").value = prefilledName;
    document.getElementById("owner-results").innerHTML = "";
    document.getElementById("name").focus();

    

}

async function addOwner() {

    document.getElementById("name").classList.remove("error-border-warning");
    document.getElementById("address").classList.remove("error-border-warning");
    document.getElementById("dob").classList.remove("error-border-warning");
    document.getElementById("license").classList.remove("error-border-warning");
    document.getElementById("expire").classList.remove("error-border-warning");

    const nameValue = document.getElementById("name").value.trim();
    const addressValue = document.getElementById("address").value.trim();
    const dobValue = document.getElementById("dob").value.trim();
    const licenseValue = document.getElementById("license").value.trim();
    const expiryValue = document.getElementById("expire").value.trim();

    if (!nameValue || !addressValue || !dobValue || !licenseValue || !expiryValue) {

        if (!nameValue) {
            document.getElementById("name").classList.add("error-border-warning");
        }
        if (!addressValue) {
            document.getElementById("address").classList.add("error-border-warning");
        }
        if (!dobValue) {
            document.getElementById("dob").classList.add("error-border-warning");
        }
        if (!licenseValue) {
            document.getElementById("license").classList.add("error-border-warning");
        }
        if (!expiryValue) {
            document.getElementById("expire").classList.add("error-border-warning");
        }

        document.getElementById("message-owner").textContent = "Error: Fill all input fields";
        document.getElementById("message-owner").classList.add("error-message-warning");
        return;

    } else {
        document.getElementById("message-owner").textContent = "";
        document.getElementById("message-owner").classList.remove("error-message-warning");
    }


    const { data, error } = await _supabase
        .from("People")
        .select("*")

    if (error)
        return;



    const dup = data.some(table =>
        (table.Name || "").toLowerCase() === nameValue.toLowerCase() &&
        (table.Address || "").toLowerCase() === addressValue.toLowerCase() &&
        (table.DOB || "").toLowerCase() === dobValue.toLowerCase() &&
        (table.LicenseNumber || "").toLowerCase() === licenseValue.toLowerCase() &&
        (table.ExpiryDate || "").toLowerCase() === expiryValue.toLowerCase()
    );

    if (dup) {

        document.getElementById("name").classList.add("error-border-warning")
        document.getElementById("address").classList.add("error-border-warning");
        document.getElementById("dob").classList.add("error-border-warning");
        document.getElementById("license").classList.add("error-border-warning");
        document.getElementById("expire").classList.add("error-border-warning");

        document.getElementById("message-owner").classList.add("error-message-warning");
        document.getElementById("message-owner").textContent = "Error: This person exists!";
        return;
    }

    
    const { data: insertedData, error: insertError } = await _supabase
        .from("People")
        .insert([
            {
                Name: nameValue,
                Address: addressValue,
                DOB: dobValue,
                LicenseNumber: licenseValue,
                ExpiryDate: expiryValue
            }
        ])
        .select()

    if (insertError) {
        return;
    }
    document.getElementById("add-owner-btn").classList.add("hidden");
    document.getElementById("message-owner").classList.remove("error-message-warning");
    document.getElementById("message-owner").textContent = "Owner added successfully";
    document.getElementById("message-owner").classList.add("success-message-warning");

    window.selectedOwnerID = insertedData[0].PersonID;

    document.getElementById("name").disabled = true;
    document.getElementById("name").classList.add("disabled-field");

    document.getElementById("address").disabled = true;
    document.getElementById("address").classList.add("disabled-field");

    document.getElementById("dob").disabled = true;
    document.getElementById("dob").classList.add("disabled-field");

    document.getElementById("license").disabled = true;
    document.getElementById("license").classList.add("disabled-field");

    document.getElementById("expire").disabled = true;
    document.getElementById("expire").classList.add("disabled-field");

    document.getElementById("owner").disabled = true;
    document.getElementById("owner").classList.add("disabled-field");


    document.getElementById("form-box-add-vehicle-rego").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-make").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-model").classList.remove("hidden");
    document.getElementById("form-box-add-vehicle-colour").classList.remove("hidden");

    document.getElementById("rego").classList.remove("hidden");
    document.getElementById("make").classList.remove("hidden");
    document.getElementById("model").classList.remove("hidden");
    document.getElementById("colour").classList.remove("hidden");

    document.getElementById("add-vehicle-btn").classList.remove("hidden");
}


const ownerInput = document.getElementById("owner");
const checkBtn = document.getElementById("check-owner-btn");



document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("owner")?.focus();
});

document.getElementById("check-owner-btn").addEventListener("click", checkOwner);
document.getElementById("new-owner-btn").addEventListener("click", newOwnerForm);
document.getElementById("add-owner-btn").addEventListener("click", addOwner);
document.getElementById("add-vehicle-btn").addEventListener("click", addVehicle);


checkBtn.disabled = ownerInput.value.trim() === "";

ownerInput.addEventListener("input", () => {
    checkBtn.disabled = ownerInput.value.trim() === "";
});