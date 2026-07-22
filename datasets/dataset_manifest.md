# Dataset Manifest for physiq-ai

This document lists all datasets downloaded and their locations within this directory.

## 1. Core Datasets (Local Clones & Files)

### Indian Food & Nutrition
- **IFCT 2017 (Govt. of India)**: Official food composition tables.
  - **Source**: `https://github.com/nodef/ifct2017`
  - **Path**: `./ifct_indian_food/`
- **Indian Food 101**: Basic list of Indian dishes.
  - **Source**: `https://github.com/lovnishverma/datasets`
  - **Path**: `./food/indian_food_101.csv`
- **Cleaned Indian Recipes**: ~6800 cleaned Indian recipes.
  - **Source**: `https://huggingface.co/datasets/Anupam007/indian-recipe-dataset`
  - **Path**: `./food/indian-recipe-cleaned/`
- **Indian Recipes (nf-analyst)**: Another large recipe dataset.
  - **Source**: `https://huggingface.co/datasets/nf-analyst/indian_recipe_dataset`
  - **Path**: `./food/indian-recipe-nf/`
- **Indian Food Images**: Multi-class image dataset.
  - **Source**: `https://huggingface.co/datasets/bharat-raghunathan/indian-foods-dataset`
  - **Path**: `./food/indian-foods-images/`
- **Indian Food Recipes (nileshiq)**: ~2k recipes with details.
  - **Source**: `https://github.com/nileshiq/Indian-Food`
  - **Path**: `./food/indian-food-recipes-nileshiq.csv`
- **10k South Asian Recipes**: Large recipe set with nutrition.
  - **Source**: `https://huggingface.co/datasets/jason1966/ahsanneural_10k-south-asian-recipes-with-nutrition-and-steps`
  - **Path**: `./food/south-asian-recipes-10k/`

### General Food & Nutrition
- **General Nutrition (Small)**: ~1k common food items.
  - **Source**: `https://huggingface.co/datasets/adarshzolekar/foods-nutrition-dataset`
  - **Path**: `./food/general-nutrition-small/`
- **Recipes with Nutrition (Large)**: Comprehensive recipe and nutrition data.
  - **Source**: `https://huggingface.co/datasets/datahiveai/recipes-with-nutrition`
  - **Path**: `./food/recipes-with-nutrition-large/`

### Exercise & Fitness
- **Free Exercise DB**: 800+ exercises in JSON.
  - **Source**: `https://github.com/yuhonas/free-exercise-db`
  - **Path**: `./free_exercises/`
- **Exercise GIFs & Data**: 1300+ exercises with GIFs and instructions.
  - **Source**: `https://github.com/hasaneyldrm/exercises-dataset`
  - **Path**: `./exercise_gifs_data/`
- **WRKOUT Exercises JSON**: Simple JSON exercise list.
  - **Source**: `https://github.com/wrkout/exercises.json`
  - **Path**: `./exercise/wrkout-exercises-json/`
- **RepDB Exercise Sample**: Sample of 21 exercises with images/instructions.
  - **Source**: `https://github.com/sergei-argutin/exercise-dataset`
  - **Path**: `./exercise/repdb-exercise-sample/`
- **MET Values Compendium**: Metabolic Equivalent of Task values for calorie calculation.
  - **Source**: `https://github.com/tfardella/compendium_of_physical_activiy_mysql_format`
  - **Path**: `./exercise/met-values-compendium/`
- **DataMinati Exercise CSV**: Simple exercise log dataset.
  - **Source**: `https://github.com/DataMinati/Datasets-`
  - **Path**: `./exercise/dataminati_exercise.csv`

## 2. Large External Archives

- **USDA FoodData Central**: The most comprehensive US food composition database.
  - **Source**: `https://fdc.nal.usda.gov/download-datasets.html`
  - **Path (Archive)**: `./external_archives/FoodData_Central_USDA.zip`
  - **Path (Extracted)**: `./external_archives/usda_extracted/`
- **Open Food Facts (English)**: Crowdsourced database of ~1M+ food products.
  - **Source**: `https://static.openfoodfacts.org/data/en.openfoodfacts.org.products.csv`
  - **Path**: `./external_archives/openfoodfacts_products_en.csv`

