import { QdrantClient } from "@qdrant/js-client-rest";


const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey:process.env.QDRANt_API_KEY,
});

const { exists } = await client.collectionExists("items");

if (!exists) {
    await client.createCollection("items", {
        vectors: { size: 384, distance: "Cosine" },
    });
}



const menuItems = [
    // Name, description, price, category
    ["Cheese Pizza", "Pizza with tomato sauce and cheese", "$8.00", "Pizza"],
    ["Veggie Pizza", "Pizza with peppers, onions, and cheese", "$9.00", "Pizza"],
    ["Chicken Burger", "Grilled chicken with lettuce in a bun", "$7.00", "Burgers"],
    ["Veggie Burger", "Bean patty with lettuce in a bun", "$6.00", "Burgers"],
    ["French Fries", "Crispy potato fries with salt", "$3.00", "Sides"],
    ["Garden Salad", "Lettuce, tomato, and cucumber", "$4.00", "Sides"],
    ["Lentil Curry", "Vegetarian lentil curry with tomatoes and rice", "$8.00", "Vegetarian"],
    ["Tofu Stir-Fry", "Vegetarian stir-fry with tofu, broccoli, and bell peppers", "$9.00", "Vegetarian"],
    ["Chickpea Wrap", "Vegetarian wrap with chickpeas, hummus, and cucumber", "$7.00", "Vegetarian"],
    ["Grilled Chicken Bowl", "Grilled chicken breast with brown rice and steamed vegetables", "$10.00", "Chicken"],
    ["Lemon Chicken Plate", "Lemon-grilled chicken breast with brown rice and roasted broccoli", "$11.00", "Chicken"],
    ["Herb Chicken Salad", "Herb-grilled chicken breast with mixed greens, cucumber, and tomatoes", "$9.00", "Chicken"],
];


const points = menuItems.map((menuItem, idx) => ({
    id: idx,
    vector: {
        text: `${menuItem[0]} ${menuItem[1]}`,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    payload: {
        item_name: menuItem[0],
        description: menuItem[1],
        price: menuItem[2],
        category: menuItem[3],
    },
}));

await client.upsert("items", { points });


const queryText = "healthy dishes";

const results = await client.query("items", {
    query: {
        text: queryText,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    with_payload: true,
    limit: 5,
});

for (const result of results.points) {
    console.log(`Item: ${result.payload?.item_name || "N/A"}`);
    console.log(`Score: ${result.score}`);
    console.log(`Description: ${result.payload?.description || "N/A"}`);
    console.log(`Price: ${result.payload?.price || "N/A"}`);
    console.log("---");
}
