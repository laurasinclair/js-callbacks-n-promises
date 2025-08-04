// =================================
// 👉 Fetch() syntax

// fetch("https://url-to-fetch.com") // returns a Promise
// 	.then((response) => {
// 		return response.json(); // we have to parse the response (=> turn it into a js object)
// 	})
// 	.then((data) => {
// 		console.log("Parsed response: ", data);
// 	})
// 	.catch((err) => console.log("❌ ", err));





















// =================================
// 👉 A practical example

// fetch("https://api.spacexdata.com/v4/launches")
// 	.then((response) => {
// 		console.log(response) // you can compare see how it looks before being parsed
// 		return response.json();
// 	})
// 	.then((data) => {
// 		console.log(data) // now it's a js object
// 		if (!data) return;

// 		// resetting #app content
// 		const app = document.querySelector("#app");
// 		app.innerHTML = "";
// 		app.classList.remove("center");

// 		// creating a wrapper div for the data
// 		const wrapper = document.createElement("div");
// 		wrapper.classList.add("spaceX-wrapper");
// 		app.appendChild(wrapper);

// 		data
// 			.slice(0, 20) // grabbing the first x results
// 			.forEach((launchObj) => { // going through each element
// 				// finding the image url
// 				const patchImage = launchObj.links.patch.small;
// 				if (!patchImage) return;

// 				// creating a container div for each
// 				const div = document.createElement("div");
// 				div.classList.add("spaceX-badge");

// 				// creating an image for each
// 				const imgElement = document.createElement("img");
// 				imgElement.setAttribute("src", patchImage);

// 				// adding the image to the div + the div to the wrapper
// 				div.appendChild(imgElement);
// 				wrapper.appendChild(div);
// 			});
// 	})
// 	.catch((err) => console.log("❌", err));

// console.log("this will be displayed first!");






















// =================================
// 👉 "return await..."

// async function displayMissionPatches() {
// 	try {
// 		// 1. "return await" is redundant
// 		// return await fetch("https://api.spacexdata.com/v4/launches");


// 		// 2. we can just return fetch()
// 		return fetch("https://api.spacexdata.com/v4/launches"); // will return a pending promise
// 	} catch (error) {
// 		console.log("❌", error);
// 	}
// }

// displayMissionPatches()
// 	.then((response) => response.json())
// 	.then((data) => {
// 		console.log(`This request gave us ${data.length} results.`);
// 	})
// 	.catch((error) => console.log("❌", error));

// console.log("this will be displayed first!");




















// =================================
// 👉 Careful now

async function displayMissionPatches() {
	try {
		const response = await fetch("https://api.spacexdata.com/v4/launches");

		// // don't try to dig into a response while you're awaiting it
		// const firstMission1 = await response.json()[0].details; // will cause an error
		// console.log("🚀 Mission details: ", firstMission1); // will cause an error

		// 1. await the response completely
		const firstMission2 = await response.json();
		// 2. now delve into it
		console.log("🚀 Mission details:", firstMission2[0].details);
	} catch (error) {
		console.log("❌ ", error);
	}
}

displayMissionPatches();
