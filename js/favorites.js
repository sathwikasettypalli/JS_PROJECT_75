function addFavorite(meal){

if(typeof meal === "string"){
meal = JSON.parse(decodeURIComponent(meal))
}

let favs = JSON.parse(localStorage.getItem("favorites")) || []

if(!favs.some(f => f.idMeal === meal.idMeal)){
    favs.push(meal)
    localStorage.setItem("favorites", JSON.stringify(favs))
    alert("Added to favorites")
}else{
    alert("Already in favorites")
}

}
//-------------------------------------------------------------------------------------------
function loadFavorites(){

let favs = JSON.parse(localStorage.getItem("favorites")) || []

let container = document.getElementById("favorites")

if(!container){
    console.error("Favorites container not found")
    return
}

container.innerHTML = ""

if(favs.length === 0){
    container.innerHTML = "<h3>No favorites yet 😔</h3>"
    return
}

favs.forEach(meal => {

let card = document.createElement("div")

card.className = "card"

card.innerHTML = `
<img src="${meal.strMealThumb}">
<h3>${meal.strMeal}</h3>
<button onclick="removeFavorite('${meal.idMeal}')">❤️ Remove</button>
`

container.appendChild(card)

})

}
//---------------------------------------------------------------------------------

function removeFavorite(id){

let favs = JSON.parse(localStorage.getItem("favorites")) || []

favs = favs.filter(meal => String(meal.idMeal) !== String(id))

localStorage.setItem("favorites", JSON.stringify(favs))

loadFavorites()

}





















