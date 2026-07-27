export const SaveInStorage = ( key, item )=> {
    // Get Elements that are saved on LocalStorage
    let elements = JSON.parse(localStorage.getItem(key));
    console.log("Elements");
    console.log(elements);
    // Check if there is an array
    if(Array.isArray(elements)) {
        // Add a new element
        elements.push(item);
    }else{
        // Create a new Array with the movie in it
        elements = [item];
    }
    // Save it on LocalStorage
    localStorage.setItem(key, JSON.stringify(elements));

    // Return Saved Object
    return item;
}