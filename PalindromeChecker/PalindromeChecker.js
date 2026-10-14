function add() {
    let theWord = document.getElementById("newWord").value;
    let theAlgorithmNumber = document.getElementById("algorithmNumber").value;
    let theSensitivity = document.getElementById("sensitivity").value;

    if(theSensitivity == "insensitive"){
        theWord = theWord.toLowerCase();
    }

    if(theAlgorithmNumber == 1 && theWord != "") {
        for(let i=0; i < theWord.length/2; i++) {
            if(theWord[i] != theWord[theWord.length-i-1]) {
                // add the word to the list
                let tableRef = document.getElementById("myList1");
                (tableRef.insertRow(tableRef.rows.length)).innerHTML = theWord +": false";
                return false;
            }
        }
        // add the word to the list
        let tableRef = document.getElementById("myList1");
        (tableRef.insertRow(tableRef.rows.length)).innerHTML = theWord +": true";
        return true;
    }
    else if(theAlgorithmNumber == 2 && theWord != "") {

        let middle = Math.floor(theWord.length / 2);

        // Even length word
        if(theWord.length % 2 == 0) {

            for(let i = 0; i < theWord.length / 2; i++) {

                if(theWord[middle - 1 - i] != theWord[middle + i]) {

                    let tableRef = document.getElementById("myList2");
                    (tableRef.insertRow(tableRef.rows.length)).innerHTML = theWord + ": false";
                    return false;
                }
            }
        }

        // Odd length word
        else {

            for(let i = 1; i <= middle; i++) {

                if(theWord[middle - i] != theWord[middle + i]) {

                    let tableRef = document.getElementById("myList2");
                    (tableRef.insertRow(tableRef.rows.length)).innerHTML = theWord + ": false";
                    return false;
                }
            }
        }

        // If no letters were different
        let tableRef = document.getElementById("myList2");
        (tableRef.insertRow(tableRef.rows.length)).innerHTML = theWord + ": true";
        return true;
    }
    else if (theAlgorithmNumber == 3 && theWord != "") {

        let reversedWord = "";

        for(let i = theWord.length - 1; i >= 0; i--) {
            reversedWord += theWord[i];
        }

        if(theWord == reversedWord) {
            let tableRef = document.getElementById("myList3");
            (tableRef.insertRow(tableRef.rows.length)).innerHTML = theWord + ": true";
            return true;
        }
        else {
            let tableRef = document.getElementById("myList3");
            (tableRef.insertRow(tableRef.rows.length)).innerHTML = theWord + ": false";
            return false;
        }
    }
    
}
function clearList1() {
   // clear the table of all rows
    let tableRef = document.getElementById("myList1");
    tableRef.innerHTML = " "; 
}
function clearList2() {
   // clear the table of all rows
    let tableRef = document.getElementById("myList2");
    tableRef.innerHTML = " "; 
}
function clearList3() {
   // clear the table of all rows
    let tableRef = document.getElementById("myList3");
    tableRef.innerHTML = " "; 
}