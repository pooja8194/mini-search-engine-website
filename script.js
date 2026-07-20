// Get button
const searchButton = document.querySelector("button");

// Add click event
searchButton.addEventListener("click", async function () {

    // Get keyword
    const keyword = document.querySelector("input[type='text']").value.trim().toLowerCase();

    // Get search type
    const searchType = document.querySelector("input[name='search']:checked").nextSibling.textContent.trim();

    // Result section
    const result = document.querySelector(".result");

    if (keyword === "") {

        result.innerHTML = `
            <h2>Search Result</h2>
            <p>Please enter a keyword.</p>
        `;
        return;
    }

    try {

        let url = "";

        if (searchType === "Single Search") {
        
        url = `https://mini-search-engine-production-fb9d.up.railway.app/search?keyword=${keyword}`;
        }
        else if (searchType === "AND Search") {
        
         url = `https://mini-search-engine-production-fb9d.up.railway.app/search/and?keywords=${encodeURIComponent(keyword)}`;        
        }
        else {
        
        url = `https://mini-search-engine-production-fb9d.up.railway.app/search/or?keywords=${encodeURIComponent(keyword)}`;         
        }
        
        result.innerHTML = `
        <h2>Search Result</h2>
        
        <div class="loader"></div>
        
        <p style="text-align:center;font-weight:bold;">
        Searching...
        </p>
        `;
        
        const startTime = performance.now();

        await new Promise(resolve => setTimeout(resolve, 800));

        const response = await fetch(url);

        const endTime = performance.now();

        const files = await response.json();

        if (files.length === 0) {

            result.innerHTML = `
                <h2>Search Result</h2>
                <p><strong>Keyword:</strong> ${keyword}</p>
                <p style="color:red;">
                ❌ No matching documents found.
                </p>

                <p>
                Please try another keyword.
                </p>
            `;

            return;
        }

        let html = `
            <h2>Search Result</h2>

            <p><strong>Keyword:</strong> ${keyword}</p>

            <p><strong>Search Type:</strong> ${searchType}</p>

            <p><strong>Files Found:</strong> ${files.length}</p>

            <p><strong>Search Time:</strong> ${(endTime - startTime).toFixed(2)} ms</p>

            <ol>
        `;

        files.forEach(file => {
            html += `<li>${file}</li>`;
        });

        html += "</ol>";

        result.innerHTML = html;

    } catch (error) {

        result.innerHTML = `
            <h2>Search Result</h2>
            <p>Cannot connect to Spring Boot server.</p>
        `;

        console.error(error);
    }

});