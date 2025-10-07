const recipes = require('../models/recipeModel')

//Get all recipes from DB
exports.getAllRecipes=async(req,res)=>{
    console.log("Inside getAllRecipes");
    try{
        const allRecipes = await recipes.find()
        res.status(200).json(allRecipes)
    }
    catch(err){
        res.status(401).json(err)
    }
    
}

//get a recipe
exports.getARecipes=async(req,res)=>{
    console.log("Inside getARecipes");
    const {id}= req.params
    try{
        const aRecipes = await recipes.findById({_id:id})
        res.status(200).json(aRecipes)
    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}

exports.getRelatedRecipes=async(req,res)=>{
    console.log("Inside getRelatedRecipes");
    const cuisine= req.query.cuisine
    try{
        const aRecipes = await recipes.find({cuisine})
        res.status(200).json(aRecipes)
    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}

//Recipe add
exports.addRecipe=async(req,res)=>{
    console.log("add recipe");
    const {name, ingredients,  instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,  caloriesPerServing, image,mealType} = req.body

    try{
            const existingRecipe = await recipes.findOne({name})
            if(existingRecipe){
                res.status(402).json("Recipe already existing")
            }
            else{
                const newRecipe = new recipes({
                    name, ingredients,  instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,  caloriesPerServing, image,mealType
                })
                await newRecipe.save()
                res.status(200).json(newRecipe)
            }
    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}
exports.updateRecipe=async(req,res)=>{
    console.log("Update recipe");
    const {id}=req.params
    const {name, ingredients,  instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,  caloriesPerServing, image,mealType} = req.body

    try{
            const updateRecipe = await recipes.findByIdAndUpdate({_id:id},{
                    name, ingredients,  instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,  caloriesPerServing, image,mealType
                },{new:true})
                await updateRecipe.save()
                res.status(200).json(updateRecipe)
            }
    
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}

exports.deleteRecipe=async(req,res)=>{
    console.log("Update recipe");
    const {id}=req.params
    
    try{
            const deleteRecipe = await recipes.findByIdAndDelete({_id:id})
                res.status(200).json(deleteRecipe)
            }
    
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}