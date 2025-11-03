document.addEventListener("DOMContentLoaded", function() {
    
    const searchButton = document.getElementById("searchButton");
    const searchInput = document.getElementById("searchInput");
    const tableBody = document.querySelector("#studentTable tbody");
    const rows = tableBody.getElementsByTagName("tr");

    searchButton.addEventListener("click", function() {
        
        const searchTerm = searchInput.value.toLowerCase().trim();
        const isNumericSearch = !isNaN(searchTerm) && searchTerm.trim() !== "";

        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            const cells = row.getElementsByTagName("td"); 
            let match = false; 

            if (isNumericSearch) {
                const score = cells[3].textContent.trim();
                if (score === searchTerm) {
                    match = true;
                }
            } else {
                const name = cells[0].textContent.toLowerCase();
                const surname = cells[1].textContent.toLowerCase();
                const birthYear = cells[2].textContent.toLowerCase();

                if (name.includes(searchTerm) || 
                    surname.includes(searchTerm) || 
                    birthYear.includes(searchTerm)) {
                    match = true;
                }
            }

            if (match) {
                row.style.display = ""; 
            } else {
                row.style.display = "none"; 
            }
        }
    });

    searchInput.addEventListener("input", function() {
        if (searchInput.value.trim() === "") {
            for (let i = 0; i < rows.length; i++) {
                rows[i].style.display = "";
            }
        }
    });
});