
async function getCatFact() {
    // Build the API call
    let apiString = "https://meowfacts.herokuapp.com/";

    let theLanguage = document.getElementById("language").value;

    apiString = apiString + "?lang=" + theLanguage;

    // Make the API call
    let response = await fetch(apiString);

    // Read the response as JSON
    let jsonData = await response.json();

    // Clear previous results
    document.getElementById("myCatFact").innerHTML = "";
    
    //Display cat fact
    document.getElementById("myCatFact").innerHTML = jsonData.data[0];

    return true;
}


