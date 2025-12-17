// Mock service for Nano Banana Pro

export const generateRecipe = async (prompt) => {
    console.log("Generating recipe for:", prompt);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock response
    return {
        title: "Fluffy Cloud Pancakes",
        description: "The softest, wobbliest pancakes you've ever tasted! Like eating a hug.",
        servings: 2,
        prepTime: "15 mins",
        cookTime: "10 mins",
        ingredients: [
            { name: "All-purpose Flour", amount: "1.5 cups", icon: "flour" },
            { name: "Sugar", amount: "2 tbsp", icon: "sugar" },
            { name: "Milk", amount: "1 cup", icon: "milk" },
            { name: "Eggs", amount: "2", icon: "egg" },
            { name: "Vanilla Extract", amount: "1 tsp", icon: "bottle" }
        ],
        tools: [
            { name: "Whisk", icon: "whisk" },
            { name: "Non-stick Pan", icon: "pan" }
        ],
        steps: [
            { step: 1, text: "Mix dry ingredients in a big sparkly bowl!", image: "mix_dry" },
            { step: 2, text: "Whisk wet ingredients until bubbly.", image: "whisk_wet" },
            { step: 3, text: "Combine gently. Don't overmix or the clouds will deflate!", image: "combine" },
            { step: 4, text: "Cook on low heat until golden fluffy circles appear.", image: "cook" }
        ]
    };
};
