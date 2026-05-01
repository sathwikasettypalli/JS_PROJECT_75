const RECIPE_API = "https://api.edamam.com/api/recipes/v2?type=public";

const APP_ID = "cc3f8abd";
const APP_KEY = "7f161b9fd5ff4e5fffde8f9a81b79c60";


const categories = {
breakfast: [
"Egg",
"Toast",
"Pancakes",
"Oats"
],

lunch: [
"Chicken",
"Rice",
"Beef",
"Dal",
"Roti",
"Biryani"
],

dinner: [
"Pasta",
"Noodles",
"Soup",
"salad"
 ]
}

async function searchRecipe(query){

let search = query || document.getElementById("searchInput").value
let results = document.getElementById("results")

results.innerHTML = ""

try {


let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
let data = await res.json()

// fallback if no results
if(!data.meals){

let res2 = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${search}`)
let data2 = await res2.json()

if(!data2.meals){
results.innerHTML = `
<h2>No recipes found 😔</h2>
<p>Try searching: Chicken, Pasta, Egg, Rice</p>
`
return
}

// fetch full details for first item
let mealId = data2.meals[0].idMeal

let res3 = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
let fullData = await res3.json()

data.meals = fullData.meals
}

data.meals.forEach(meal => {

let ingrList = []

for(let i=1;i<=20;i++){
let ing = meal[`strIngredient${i}`]
let mea = meal[`strMeasure${i}`]

if(ing && ing.trim() !== ""){
let item = `${mea || ""} ${ing}`.trim()

// ❌ remove bad words
if(!item.toLowerCase().includes("to taste") &&
   !item.toLowerCase().includes("as needed")){
ingrList.push(item)
}
}
}

let ingredients = ingrList.join("\n")

let card = document.createElement("div")
card.className = "card"

card.innerHTML = `

<img src="${meal.strMealThumb}">

<h3>${meal.strMeal}</h3>

<h4>Ingredients</h4>
<pre>${ingredients}</pre>

<h4>Process</h4>
<p>${meal.strInstructions}</p>

<div class="nutrition">Loading nutrition...</div>

<button onclick="speak(\`${meal.strInstructions}\`)">🔊 Listen</button>

<button class="like-btn">👍 Like (<span>0</span>)</button>

<button onclick='addFavorite(${JSON.stringify(meal)})'>
❤️ Favorite
</button>

<div class="comments">
<input type="text" class="comment-input" placeholder="Write comment...">
<button class="comment-btn">Post</button>
<div class="comment-list"></div>
</div>

`

// ✅ FIX 1: append card
results.appendChild(card)
let likeBtn = card.querySelector(".like-btn")
let likeCount = likeBtn.querySelector("span")

let count = 0

likeBtn.addEventListener("click", () => {
count++
likeCount.textContent = count
})

let commentBtn = card.querySelector(".comment-btn")
let commentInput = card.querySelector(".comment-input")
let commentList = card.querySelector(".comment-list")

commentBtn.addEventListener("click", () => {

let text = commentInput.value.trim()

if(text === "") return

let p = document.createElement("p")
p.textContent = text

commentList.appendChild(p)

commentInput.value = ""

})

// ✅ FIX 2: load nutrition
let nutritionDiv = card.querySelector(".nutrition")

getNutrition(ingredients).then(n => {
nutritionDiv.innerHTML = n
})

})

} catch(err){
console.error(err)
results.innerHTML = "<h2>Error loading recipes</h2>"
}

}
//----------------------------------------------------------------------------------
function speak(text){

if(!text){
alert("No text to read")
return
}

let speech=new SpeechSynthesisUtterance()

speech.text=text
speech.lang="en-IN"


speechSynthesis.speak(speech)

}
//-------------------------------------------------------------------------
function voiceSearch(){

let recognition=new webkitSpeechRecognition()

recognition.lang="en-IN"

recognition.start()

recognition.onresult=function(e){

let speech=e.results[0][0].transcript

document.getElementById("searchInput").value=speech

searchRecipe(speech)

}

}
//----------------------------------------------------------------------------------------
async function detectDish(){

let input=document.getElementById("imageInput")

let file=input.files[0]

if(!file){
alert("Upload image")
return
}

let img=new Image()
img.src=URL.createObjectURL(file)

img.onload=async function(){

let model=await mobilenet.load()

let prediction=await model.classify(img)

let dish=prediction[0].className.split(",")[0]

searchRecipe(dish)

}

}

var dishes = [
"Chicken Biryani",
"Chicken Curry",
"Chicken Fry",
"Chicken 65",
"Mutton Biryani",
"Paneer Butter Masala"
];

function searchDish(){

var keyword = document.getElementById("searchInput").value.toLowerCase();
var results = document.getElementById("results");

results.innerHTML="";

for(var i=0;i<dishes.length;i++){

var dish = dishes[i];

if(dish.toLowerCase().includes(keyword)){

results.innerHTML += "<div class='dish'><h3>"+dish+"</h3><a href='dish.html?name="+dish+"'>View Dish</a></div>";

}

}

}
//---------------------------------------------------------------------------------------
async function getNutrition(ingredients){

let ingrArray = ingredients
  .split("\n")
  .map(i => i.trim())
  .filter(i => i.length > 0)

try{

let response = await fetch(`https://api.edamam.com/api/nutrition-details?app_id=${APP_ID}&app_key=${APP_KEY}`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:"Recipe",
ingr: ingrArray
})
})

let data = await response.json()

console.log("Nutrition API:", data)

if(data.status === "error"){
return `
<h4>Nutrition</h4>
<p>Calories: Approx 300–600 kcal</p>
`
}

}catch(err){
console.error(err)
return "<p>Nutrition unavailable</p>"
}
}


function showCategory(type){

let results = document.getElementById("results")

results.innerHTML = ""

categories[type].forEach(item => {

let div = document.createElement("div")

div.className = "dish"

div.innerHTML = `
<h3>${item}</h3>
<button onclick="searchRecipe('${item}')">View Recipe</button>
`

results.appendChild(div)

})

}














