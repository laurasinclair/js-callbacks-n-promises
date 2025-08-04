// =================================
// 👉 Awaiting.

// const directions = [
// 	"Starting point: Ironhack Paris",
// 	"← Head northwest on Bd Voltaire toward Rue Léon Frot",
// 	"← Turn left onto Rue Chanzy",
// 	"* Café Titon, 34 Rue Titon, 75011 Paris, France",
// ];

// async function getOneStep(index) {
// 	return new Promise((resolve, reject) => {
// 		setTimeout(() => {
// 			if (typeof index !== "number") return reject("invalid index");
// 			if (!directions[index]) return reject("Directions not found.");

// 			console.log(`${index + 1}. ${directions[index]}`);
// 			resolve();
// 		}, 2000);
	
// 	}).catch(error => console.log("❌ ", error));
// }

// async function getDirections() {
// 	await getOneStep("not a number"); // will not stop the flow
// 	await getOneStep(0);
// 	await getOneStep(1);
// 	await getOneStep(999); // will not stop the flow
// 	await getOneStep(2);
// 	await getOneStep(3);
// 	console.log("✅ You've arrived!");
// }

// getDirections();

// console.log("this will be displayed first!");

















// =================================
// 👉 Same greetings, but async syntax

// const greeting = [
// 	"Hola",
// 	"Bonjour",
// 	"Hello",
// 	"Ahoj",
// ];

// // const getGreeting = async (index) => {
// async function getGreeting(index) {
// 	if (typeof index !== "number") throw new Error("invalid index");
// 	if (!greeting[index]) throw new Error("no greeting at index " + index);

// 	const result = await Promise.resolve(`${index}. ${greeting[index]}`); // awaiting a resolved promise
	
// 	console.log(result);
// 	return result;
// }

// getGreeting(0)
// 	.then(() => getGreeting(1))
// 	.then(() => getGreeting("not a number")) // will stop the flow
// 	.then(() => getGreeting(2))
// 	.then(() => getGreeting(3))
// 	.then(() => console.log("✅ We made it!"))
// 	.catch((err) => console.log("❌ ", err));

// console.log("this will be displayed first!");
























// =================================
// 👉 try...catch - alone!


// try {
// 	console.log("✅ 1. Great!");
// 	thisFunctionDoesNotExist("✅ 2. Great!"); // will throw an error and stop the chain
// 	console.log("✅ 3. Great!");
// 	console.log("✅ 4. Great!");
// } catch (error) {
// 	console.log("❌ ", error);
// }
























// =================================
// 👉 try...catch inside async function




const directions = [
	"Starting point: Ironhack Paris",
	"← Head northwest on Bd Voltaire toward Rue Léon Frot",
	"← Turn left onto Rue Chanzy",
	"* Café Titon, 34 Rue Titon, 75011 Paris, France",
];

function getOneStep(index) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (typeof index !== "number") return reject("invalid index");
			if (!directions[index]) return reject("Directions not found.");

			console.log(`${index + 1}. ${directions[index]}`);
			resolve();
		}, 1000);
	});
}

async function getDirections() {
	try {
		await getOneStep(0);
		await getOneStep("not a number"); // will stop the chain
		await getOneStep(1);
		await getOneStep(2);
		await getOneStep(3);

		console.log("✅ You've arrived!");
	} catch (error) {
		console.log("❌ ", error);
	}
}

getDirections();

console.log("this will be displayed first!");
