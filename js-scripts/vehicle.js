async function sanityChk() {

  const input = document.getElementById("rego").value.trim();

  document.getElementById("message").textContent = "";
  document.getElementById("rego").classList.remove("error-border-warning");

  if (input === "") {
    document.getElementById("message").classList.remove("error-message-warning");
    document.getElementById("message").classList.remove("success-message-warning");
    document.getElementById("message").classList.add("error-message-warning");
    document.getElementById("rego").classList.add("error-border-warning");
    document.getElementById("message").textContent = "Error: Empty Field";
    return;
  }
  search();

}

async function search() {

  const input = document.getElementById("rego").value.trim();
  document.getElementById("message").classList.remove("error-message-warning");  

  try {
    
    const { data, error } = await _supabase
      .from("Vehicle")
      .select("*")
      .ilike("VehicleID", `%${input}%`);


    if (data === null) {
      return;
    }

    if (!data || data.length === 0) {
      document.getElementById("results").textContent = "";
      document.getElementById("message").textContent = "No result found";
      document.getElementById("message").classList.remove("success-message-warning");
      document.getElementById("message").classList.add("error-message-warning");
      
      document.getElementById("vehicle-result-table").classList.add("hidden");
      document.getElementById("vehicle-result-title").classList.add("hidden");
      return;
    }
    const tableBody = document.getElementById("results");
    tableBody.innerHTML = "";

    document.getElementById("vehicle-result-table").classList.remove("hidden");
  document.getElementById("vehicle-result-title").classList.remove("hidden");
  
    document.getElementById("message").classList.add("success-message-warning");
    document.getElementById("message").textContent = "Search successful";
    
    for (let i = 0; i < data.length; i++) {

      const owner = await personEq(data[i].OwnerID);


      const row = document.createElement("div");
      row.classList.add("result-row");

      row.innerHTML = `
        <p><span class="row-mobile-span">Name:</span> ${owner.name}</p>
        <p><span class="row-mobile-span">License Number:</span>  ${owner.license}</p>
        <p><span class="row-mobile-span">VehicleID:</span> ${data[i].VehicleID}</p>
        <p><span class="row-mobile-span">Make:</span> ${data[i].Make}</p>
        <p><span class="row-mobile-span">Model:</span> ${data[i].Model}</p>
        <p><span class="row-mobile-span">Colour:</span> ${data[i].Colour}</p>
      `;
      tableBody.appendChild(row);
    }
    

    document.getElementById("results").focus();

  } catch (error) {
    return;
  }
}

async function personEq(owner) {

  if (owner === null) {

    return {
      name: "Unknown Owner",
      license: "Unknown"
    };
  }

  try {

    const { data, error } = await _supabase
      .from("People")
      .select("*")
      .eq("PersonID", owner)

    return {
      name: data[0].Name,
      license: data[0].LicenseNumber
    };

  } catch (error) {
    return;
  }
}

document.getElementById("submit").addEventListener("click", sanityChk)

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("rego")?.focus();
});
