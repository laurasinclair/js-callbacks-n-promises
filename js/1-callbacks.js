// =================================
// 👉 Simple callback

// function function1(callback) {
// 	console.log("1. This will be displayed first");

// 	callback();
// }

// function function2() {
// 	console.log("2. Oh hey there");
// }


// // This will cause an error 
// function1(function2()); // Uncaught TypeError: callback is not a function

// // This will work
// function1(function2);




















// =================================
// 👉 Callback hell

// const greetings = [
// 	"Hola",
// 	"Bonjour",
// 	"Hello",
// 	"Ahoj",
// ];

// function getGreeting(index, callback) {
// 	setTimeout(() => {
// 		if (!greetings[index]) {
// 			console.log("❌ no greeting at index " + index);
// 			return;
// 		}
// 		console.log(`${index}. ${greetings[index]}`);

// 		callback();
// 	}, 1000);
// }

// getGreeting(0, () => {
// 	console.log("this went well")
// 	getGreeting(1, () => {
// 		console.log("so far so good");
// 		getGreeting(2, () => {
// 			console.log("hanging on");
// 			getGreeting(3, () => {
// 				console.log("i swear it's fine");
// 				getGreeting(9999, () => {
// 					// 😰
// 				});
// 			});
// 		});
// 	});
// });

// console.log("this will be displayed first!");










// =================================
// 👉 A practical example

// // example data
// const userData = { 
// 	id: 1,
// 	profile: { name: "Bob", id: 1 },
// 	posts: [{ id: 101, title: "A blog post I just wrote" }],
// 	comments: {
// 		101: ["Nice post!"],
// 	},
// };

// function getUserId(callback) {
// 	setTimeout(() => {
// 		callback(userData.id);
// 	}, 2000);
// }

// function getUserProfile(id, callback) {
// 	setTimeout(() => {
// 		callback(userData.profile);
// 	}, 2000);
// }

// function getPosts(profile, callback) {
// 	setTimeout(() => {
// 		// if (!profile.username) throw new Error("❌ Username doesn't exist"); // 👉 will stop the chain

// 		callback(userData.posts);
// 	}, 2000);
// }

// function getComments(post, callback) {
// 	setTimeout(() => {
// 		callback(userData.comments[post.id]);
// 	}, 2000);
// }

// function display(profile, posts, comments) {
// 	console.log({
// 		"Profile:": profile,
// 		"Posts:": posts,
// 		"Comments on first post:": comments,
// 	});
// }

// getUserId((id) => {
// 	getUserProfile(id, (profile) => {
// 		getPosts(profile, (posts) => {
// 			getComments(posts[0], (comments) => {
// 				display(profile, posts, comments);
// 			});
// 		});
// 	});
// });

// console.log("this will be displayed first!");