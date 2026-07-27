export const GetStorage = key =>{
    let elements = JSON.parse(localStorage.getItem(key));
    console.log("Get Storage Working");
    console.log(elements);
    return elements;
} 