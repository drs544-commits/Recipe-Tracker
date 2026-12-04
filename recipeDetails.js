// class for recipe information
class Recipe {
    constructor(recipeName, ingredients, steps, category, cookingTime, image,serving, date){
        this.recipeName = recipeName;
        this.ingredients = ingredients;
        this.steps = steps;
        this.date = date;
        this.category = category;
        this.cookingTime = cookingTime;
        this.image = image;
        this.serving = serving;
        this.isFavorite = false;
    }
    getInfo() {
        return this.recipeName + ", " +
        this.ingredients + ", " +
        this.steps + ", " +
        this.category + ", " +
        this.cookingTime + ", " +
        this.image + ", " +
        this.serving + ", " +
        this.date + ", " +
        this.isFavorite;
    }
}

function addRecipe(newRecipe){
    // build pieces of card
    var unorderedList = $("<ul></ul>");
    var orderedList = $("<ol></ol>");
    var cardImg = $("<img>",{
        src: newRecipe.image,
        width: "10rem",
        alt: newRecipe.recipeName + " image"
    });
    var cardTitle = $("<h1></h1>",{
        text: newRecipe.recipeName,
        class: "name"
    });
    var category =  $("<h2></h2>",{
        text: "Category: " + newRecipe.category,
        class: "category"
    });
    var cookingTime = $("<h3></h3>",{
        text: "Cooking Time(minutes): " + newRecipe.cookingTime,
        class: "cooking-time"
    });
    var cookingTime = $("<h3></h3>",{
        text: "Cooking Time(minutes): " + newRecipe.cookingTime,
        class: "cooking-time"
    });
    var serving = $("<h3></h3>",{
        text: "Serving Size: " + newRecipe.serving,
        class: "cooking-time"
    });
    for (var i = 0; i < newRecipe.ingredients.length; i++){
        unorderedList.append($("<li></li>",{
            text: newRecipe.ingredients[i]
        }));
    }
    for (var i = 0; i < newRecipe.steps.length; i++){
        orderedList.append($("<li></li>",{
            text: newRecipe.steps[i]
        }));
    }
    var edit_button = $("<button></button>",{
        id: "edit_button",
        class: "btn btn-success",
        type: "button",
        text: "Edit Recipe"
    });

    // build card element
    $("#lesser-details").append(cardTitle);
    $("#lesser-details").append(category);    
    $("#lesser-details").append(cookingTime); 
    $("#lesser-details").append(serving)
    $("#lesser-details").append(edit_button);
    $("#ingredients").append(unorderedList);    
    $("#instructions").append(orderedList);    
    $("#image-container").append(cardImg);    
}

function LoadRecipe(recipe_name) {
    var value = localStorage.getItem(recipe_name);
    //This turns the string back into a recipe object
    var recipe = JSON.parse(value);
    //return the recipe object
    return recipe;
}

const dialog = document.getElementById("recipeDialog");

$("#closeDialog").on('click', function(){
    dialog.close();
});

//Corbin Task 4
function initializeDialog(){
    //get the current recipe name from the page
    const recipe_name = getRecipeParam('recipeName');
    //load the recipe
    let recipe = LoadRecipe(recipe_name);
    //set the value for the name the same as the recipe name
    $("input[name='recipe-name']").val(recipe.recipeName);
    //set the value for the category to the same as the recipe category
    $("select[name='category']").val(recipe.category);
    //set the value for the ingredients to the same as the recipe ingredients
    $("textarea[name='ingredients']").val(recipe.ingredients.join("\n"));
    //set the value for the steps to the same as the recipe steps
    $("textarea[name='steps']").val(recipe.steps.join("\n"));
    //set the value for the cooking time to the same as the recipe cooking time
    $("input[name='cooking-time']").val(recipe.cookingTime);
    //set the value for the image to the same as the recipe image
    $("select[name='image']").val(recipe.image);
    //set the value of the serving size to what user originally chose
    $("input[name='servings']").val(recipe.serving)

}


//function to edit the recipe
function editRecipe(){
    //get the current recipe name from the page
    const recipe_name = getRecipeParam('recipeName');
    //remove the old recipe from local storage
    localStorage.removeItem(recipe_name);
    //create the new recipe
    let newRecipe = createRecipe();
    //add the item to local storage
    //convert the recipie to a string with JSON
    let recipeString = JSON.stringify(newRecipe);
    // store the recipe in local storage, the first argument is uses the recipe name as the key,
    //The second argument saves the recipe object string into the local storage
    localStorage.setItem(newRecipe.recipeName, recipeString);
    //reload the page with a new argument
    window.location.href = "recipeDetails.html?recipeName=" + encodeURIComponent(newRecipe.recipeName);

    
} 

$("#createRecipeForm").on("submit", function(event) {
    event.preventDefault();
    editRecipe();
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
    // add the recipe to the page
    return newRecipe;
}


//function takes in a name for a parameter in a Url query
function getRecipeParam(recipeName){
    //create an object to store the querystring
    const parameter = new URLSearchParams(window.location.search);
    //return the recipe name parameter
    return parameter.get(recipeName)
}
//Mark  Task 4: Cooking Timer

let timerInterval = null;
let timeLeft = 0;

function loadTimer() {
    $("#timerMinutes").val(LoadRecipe(getRecipeParam('recipeName')).cookingTime); // Set the input value to the recipe's cooking time
    $("#timerDisplay").text(LoadRecipe(getRecipeParam('recipeName')).cookingTime + ":00"); // Set the timer display to the recipe's cooking time
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timerDisplay").textContent =
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function controlTimer(action) {
    var input = document.getElementById("timerMinutes");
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
            (LoadRecipe(getRecipeParam('recipeName')).cookingTime + ":00");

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



// to keep orginized / used for initializing webpage
function main(){
    loadTimer();
    //get the recipe_name passed as a parameter by the URL
    const recipe_name = getRecipeParam('recipeName');
    console.log("Stored recipe:", localStorage.getItem(recipe_name));
    //load the recipe
    let recipe = LoadRecipe(recipe_name);
    //add the recipe to the page
    addRecipe(recipe);
}   

//add an event listener so that recies can be displayed by caegory
main();

//Corbin task2 event listener for edit button
$("#edit_button").on('click', function(){
    dialog.showModal();
    initializeDialog();
});