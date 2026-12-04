// Dyllon: task3 - create recipe onject
// class for recipe information
class Recipe {
    constructor(recipeName, ingredients, steps, category, cookingTime, image, serving, date){
        this.recipeName = recipeName;
        this.ingredients = ingredients;
        this.steps = steps;
        this.date = date;
        this.category = category;
        this.cookingTime = cookingTime;
        this.image = image;
        this.serving = serving;
        this.rating = 0;
        this.isFavorite = false;
    }
    getInfo() {
        return this.recipeName + ", " +
        this.ingredients + ", " +
        this.steps + ", " +
        this.category + ", " +
        this.cookingTime + ", " +
        this.image + ", " +
        this.date + ", " +
        this.serving + ", " +
        this.rating + ", " +
        this.isFavorite;
    }
}

//Dyllon: Task 1: enable form to create recipe card with javascript

const dialog = document.getElementById("recipeDialog");
let recipes = [];
var numFav = 0;
var curCategories = [];
// calls main
main();

$("#create-recipe-button").on('click', function(){
    dialog.showModal();
});

$("#closeDialog").on('click', function(){
    dialog.close();
});

$("#addStepForm").on('submit', function(event){
    // Stop the page from reloading
    event.preventDefault();
});

$("#addRecipeForm").on('submit', function(event){
    // Stop the page from reloading
    event.preventDefault();
});

// addRecipe form submition
function createRecipe(){
    const date_added = new Date();
    console.log(date_added);
    // create recipe object
    var newRecipe = new Recipe(
        $("input[name='recipe-name']").val(),
        $("textarea[name='ingredients']").val().split("\n"),
        $("textarea[name='steps']").val().split("\n"),
        $("select[name='category']").val(),
        $("input[name='cooking-time']").val(),
        $("select[name='image']").val(),
        $("input[name='servings']").val(),
        date_added
    );
    //clear the array for the steps and ingredients
    curSteps = [];
    curIngredients = [];
    // add the recipe to the page
    recipes.push(newRecipe);
    addRecipe(newRecipe);
}

//Dyllon: task4: create a recipe card and add to the list of recipes
//adding a recipe object to the page 
function addRecipe(newRecipe){
    console.log();
    var local_date = new Date(newRecipe.date);
    //check if the item had already been in local storage or not
    if (localStorage.getItem(newRecipe.recipeName) == null){
        //Corbin Task1: research and apply how to allow a user to save where they left off
        // placed here to place the recipe at the top of local storage
        //convert the recipie to a string with JSON
        let recipeString = JSON.stringify(newRecipe);
        // store the recipe in local storage, the first argument is uses the recipe name as the key,
        //The second argument saves the recipe object string into the local storage
        localStorage.setItem(newRecipe.recipeName, recipeString);
    }
    // build pieces of card
    var recipeCard = $("<div></div>", {
        class: " card recipe-card",
        style: "width: 18rem;"
    });
    var cardImg = $("<img>",{
        src: newRecipe.image,
        class: "card-img-top",
        alt: newRecipe.recipeName + " image"
    });
    var cardBody = $("<div></div>",{
        class: "card-body",
    });
    var cardTitle = $("<h5></h5>",{
        text: newRecipe.recipeName,
        class: "card-title"
    });
        var category =  $("<p></p>",{
        text: "Category: " + newRecipe.category,
        class: "card-text"
    });
    var cookingTime = $("<p></p>",{
        text: "Cooking Time(minutes): " + newRecipe.cookingTime,
        class: "card-text"
    });
    var date_added = $("<p></p>",{
        text: "Date added: " + local_date.toLocaleDateString(),
        class: "card-text"
    });
    var serving = $("<p></p>",{
        text: "serving size: " + newRecipe.serving,
        class: "card-text"
    });
    var deleteButton = $("<button></button>",{
        text: "Delete",
        class: "btn delete"
    });
    var favoriteButton = $("<button></button>",{
        class: "btn favorite"
    });
    // Dyllon Task 2: implement a favorite button to mark recipes as favorites
    favoriteButton.html(newRecipe.isFavorite ? "<i class='bi bi-star-fill'>Unfavorite</i>" : "<i class='bi bi-star'>Favorite</i>");
    favoriteButton.on("click", function() {
        //get the recipe name from the card
        let recipe = localStorage.getItem($(this).parent().children(".card-title").text());
        recipe = JSON.parse(recipe);
        recipe.isFavorite = !recipe.isFavorite;
        this.innerHTML = recipe.isFavorite ? "<i class='bi bi-star-fill'>Unfavorite</i>" : "<i class='bi bi-star'>Favorite</i>";
        let recipeString = JSON.stringify(recipe);
        localStorage.setItem(recipe.recipeName, recipeString);
        location.reload();
    });
    const stars = $("<i></i>", {
        class: "stars"
    });
    // Mark Task 3: Create star rating buttons
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement("button");
        star.type = "button";
        star.className = "star-button";
        star.textContent = newRecipe.rating >= i ? "★" : "☆";
        star.setAttribute("aria-label", "Rate " + i + " stars");
        star.setAttribute(
            "aria-pressed",
            String(i <= newRecipe.rating)
        );
        if (i <= newRecipe.rating) {
            star.classList.add("selected");
        }
        $(star).on("click", function () {
            newRecipe.rating = i;
            let recipeString = JSON.stringify(newRecipe);
            localStorage.setItem(newRecipe.recipeName, recipeString);
            location.reload();
        });
        stars.append(star);
    }
    var parts = [cardTitle, category, cookingTime, serving, date_added, deleteButton, favoriteButton, stars];
    // build card element
    for(let i = 0; i < parts.length; i++){
        $(cardBody).append(parts[i]);
    }
    $(recipeCard).append(cardImg);
    $(recipeCard).append(cardBody);
    //inject card element
    $("#recipe-cards").prepend(recipeCard);
    if(newRecipe.isFavorite){
        $(recipeCard).clone(true).appendTo("#favoritesGrid");
    }
}

// Dyllon Task 1: update the stats on the page
function updateStats(){
    $("#totalRecipes").text(recipes.length);
    $("#favoriteCount").text(numFav);
    $("#categoryCount").text(curCategories.length);
}

//function to load the recipies from the local storage
function LoadRecipes() {
    //if the local storage is not empty
    if (localStorage.length > 0) {
        //loop over the data in local storage
        for (var i = 0; i < localStorage.length; i++){
            //get the value for the current item
            var value = localStorage.getItem(localStorage.key(i));
            //This turns the string back into a recipe object
            var recipe = JSON.parse(value);
            //add the recipe to the page
            recipes.push(recipe);
            if (recipe.isFavorite) {
                numFav++;
            }
            if (!curCategories.includes(recipe.category)) {
                curCategories.push(recipe.category);
            }
            addRecipe(recipe);
        }
    }

}

//Corbin task 3: delete the recipe 
//listener for delete button
$(document).on('click', '.delete', function(){
//listener when double clicking on a recipe card
    //get the recipe name from the card
    let recipeName = $(this).parent().children(".card-title").text();
    //remove the recipe from local storage
    localStorage.removeItem(recipeName);
    //remove the recipe card from the page
    this.parentElement.parentElement.remove();
});

//Corbin Task5: sharing information from page to page
$("#recipe-cards").on('dblclick', '.recipe-card', function(){
    let recipeName = $(this).children(".card-body").children(".card-title").text();
    //open the recipe details page and pass the recipe name as an argument
    //the ? after the html page allows an argument to be passed to the next page and the encodeURI function makes the name into a safe string for the URL
    window.location.href = "recipeDetails.html?recipeName=" + encodeURIComponent(recipeName);

});




//function: sort recipes
//Corbin Task 2, 3, and 4: sort recipes by name, cooking time, and date added
function sortRecipes(){
    switch ($("#sort-select").val()){
        case "alphabet":
            //regular subtraction doesnt work when comparing strings so we have to use a return for them
            recipes.sort((a,b) => {
                if (a.recipeName.toUpperCase() < b.recipeName.toUpperCase()) return 1;
                if (a.recipeName.toUpperCase() > b.recipeName.toUpperCase()) return -1;
            })
            break;
        case "cooktime":
            recipes.sort((a,b) => parseInt(b.cookingTime) - parseInt(a.cookingTime));
            break;
        case "mostRecent":
            recipes.sort((a,b) => new Date(a.date) - new Date(b.date));
            break;
        case "oldest":
            recipes.sort((a,b) => new Date(b.date) - new Date(a.date));
            break;
        default:
            recipes.sort((a,b) => new Date(b.date) - new Date(a.date));
            break
    }
    //delete the current recipe cards on the html
    //empty clears all childeren from an html element
    $("#recipe-cards").empty();
    //empty favorites
    $("#favoritesGrid").empty();
    //add each of the cards back
    for (let i = 0; i < recipes.length; i++){
        addRecipe(recipes[i]);
    }

}

//search for recipies in the searchbar
//corbin Task 1: implement a search bar to filter recipes by name
function search_for_recipe(){
    let search_input = $("#search_bar").val();
    //clear the recipies already displayed
    $("#recipe-cards").empty();
    $("#favoritesGrid").empty();
    if (search_input != ""){

        for(let i = 0; i < recipes.length; i++){
            if (recipes[i].recipeName.toUpperCase().includes(search_input.toUpperCase())){
                addRecipe(recipes[i]);
            }
        }
    }
    else{
        for (let i = 0; i < recipes.length; i++){
            addRecipe(recipes[i]);
        }
    }

}
//Mark  Task 4: Cooking Timer

let timerInterval = null;
let timeLeft = 0;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timerDisplay").textContent =
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function controlTimer(action) {
    const input = document.getElementById("timerMinutes");
    const message = document.getElementById("timerMessage");

    // Start timer
    if (action === "start") {
        if (timerInterval !== null) return;

        if (!input.value || !input.checkValidity()) {
            message.textContent = "Enter valid minutes.";
            return;
        }

        if (timeLeft <= 0) {
            timeLeft = Number(input.value) * 60;
        }

        input.disabled = true;
        message.textContent = "Timer is running...";
        updateTimerDisplay();

        timerInterval = setInterval(function () {
            timeLeft--;
            updateTimerDisplay();

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                input.disabled = false;
                message.textContent = "Time is up!";
                alert("Cooking timer is finished!");
            }
        }, 1000);
    }

    // Pause timer
    else if (action === "pause") {
        clearInterval(timerInterval);
        timerInterval = null;
        message.textContent = "Timer paused.";
    }

    // Reset timer
    else if (action === "reset") {
        clearInterval(timerInterval);
        timerInterval = null;
        input.disabled = false;
        timeLeft = 0;

        document.getElementById("timerDisplay").textContent =
            "00:00";

        message.textContent = "Timer reset.";
    }
}

// Connect buttons to the function
document.getElementById("startTimer").addEventListener("click", function () {
    controlTimer("start");
});

document.getElementById("pauseTimer").addEventListener("click", function () {
    controlTimer("pause");
});

document.getElementById("resetTimer").addEventListener("click", function () {
    controlTimer("reset");
});


//Mark task 2 filter category
function CategoryFilter(){
    $("#recipe-cards").empty();
    $("#favoritesGrid").empty();
    let categoryName;
    switch ($("#filterCategory").val()){
        case "Bre":
            categoryName = "Breakfast";
            break;
        case "Lun":
            categoryName = "Lunch";
            break;
        case "Din":
            categoryName = "Dinner";
            break;
        case "Sna":
            categoryName = "Snack"
            break;
        case "Des":
            categoryName = "Dessert";
            break;
        default:
            for(i = 0; i < recipes.length; i++)
            {
                addRecipe(recipes[i]);
            }
            return;

    }
    for(i = 0; i < recipes.length; i++)
    {
        if(recipes[i].category == categoryName)
        {
            addRecipe(recipes[i]);
        }
    }
    
}

// to keep orginized / used for initializing webpage
function main(){
    LoadRecipes();
    updateStats();
}

