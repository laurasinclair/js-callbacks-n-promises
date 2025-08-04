
// =================================
// 👉 Promise syntax


// // declaring a Promise

// const myPromise = new Promise((resolve, reject) => {
//    if (/* condition */) {
//       resolve(/* value returned to .then() */);
//    }
//    else {
//       reject(/* reason sent to .catch() */);
//    }
// });


// // handling my promise

// myPromise()
// 	.then(() => {
// 		// if my promise was fulfilled, do this
// 	})
// 	.catch(() => {
// 		// if my promise was rejected, do that
// 	})
// 	.finally(() => {
// 		// either way, do this
// 	});
















// =================================
// 👉 Throwing errors and catching them

// function someFunction(word) {
// 	return new Promise((resolve, reject) => {
// 		if (!word) return reject("word not valid");
// 		if (word.length < 2) return reject("I don't like this word, it's too short");
// 		if (word.length > 10) return reject("this word is far too long for my taste!");

// 		const result = word[0].toUpperCase() + word.slice(1);
// 		resolve(result);
// 	});
// }

// someFunction("abc")
// 	.then((value) => console.log("✅ " + value))
// 	.catch(error => console.log("❌ " + error));

// someFunction(); // throws an error if nothing is chained

// someFunction()
// 	.catch(error => console.log("❌ " + error)); // at least catches the error

// console.log("this will be displayed first!");


















// =================================
// 👉 Pending, Resolved, Rejected
 
 
// const promisePending = new Promise((resolve, reject) => {});
// console.log(promisePending); // we're console.logging the Promise itself, not the return value of the promise


// const promiseResolved = Promise.resolve("✅ Resolved");
// console.log(promiseResolved); // we're console.logging the Promise itself, not the return value of the promise


// const promiseRejected = Promise.reject("Rejected") // throws an error if there's no .catch()
// // const promiseRejected = Promise.reject("Rejected").catch((error) => console.log("❌", error));
// console.log(promiseRejected); // we're console.logging the Promise itself, not the return value of the promise

















// =================================
// 👉 Resolve() and reject()

 
// const user = {
// 	isLoggedIn: true,
// 	hasAccess: true,
// };

// const myPromise = new Promise((resolve, reject) => {
// 	if (user.isLoggedIn) {

// 		if (!user.hasAccess) {
// 			reject("Access denied.");
// 		}
		
// 		resolve("Welcome back!");
// 	}

// 	reject("Access denied.")
// });

// myPromise
// 	.then((value) => {
// 		console.log("✅ Resolved with: ", value);
// 	})
// 	.catch((err) => {
// 		console.log("❌ catch() -> ", err)
// 	});

// console.log("this will be displayed first!");
 
 
 
 














// =================================
// 👉 Conditions & catching errors

// const user = {
// 	username: "Bob",
// 	isLoggedIn: true,
// 	isAdmin: true,
// 	isPremium: true,
// };

// const getUserData = new Promise((resolve, reject) => {
// 	if (user.isLoggedIn) {
// 		if (!user.isAdmin) throw new Error("User is not an admin.");
// 		resolve(user);
// 	} else {
// 		reject("User not logged in.");
// 	}
// });

// getUserData
// 	.then((value) => {
// 		console.log(value)

// 		if (!value.isPremium) throw new Error("User needs a premium account.");

// 		console.log("✅ Resolved value: Welcome back, " + value.username);
// 		return value.username;
// 	})
// 	.catch((error) => {
// 		console.log("❌ ", error);
// 	});

// console.log("this will be displayed first!");




 
 














// =================================
// 👉 Return value in .then()

// const user = {
// 	username: "Bob",
// 	isLoggedIn: true,
// 	isAdmin: true,
// 	isPremium: true,
// };

// const showUsername = new Promise((resolve, reject) => {
// 	resolve(user.username);
// });

// showUsername
// 	.then((value) => {
// 		console.log("✅ 1. Resolved by showUsername():", value);
// 		return value + "[🌺]";
// 	})
// 	.then((value) => {
// 		console.log("✅ 2. Returned by .then():", value);
// 		return value + "[🌼]";
// 	})
// 	.then((value) => {
// 		console.log("✅ 3. Returned by .then():", value);
// 		return value + "[🌸]";
// 	})
// 	.then((value) => {
// 		console.log("✅ 4. Returned by .then():", value);
// 		return value;
// 	})
// 	.catch((err) => console.log("❌", err));

// console.log("this will be displayed first!");














// =================================
// 👉 Promise.all()

// const promise1 = new Promise((resolve, reject) => {
// 	setTimeout(() => {
// 		reject("1. Promise rejected");
// 		resolve("1. This worked");
// 	}, 1000);
// });

// const promise2 = new Promise((resolve, reject) => {
// 	setTimeout(() => {
// 		reject("2. Promise rejected");
// 		resolve("2. This also worked");
// 	}, 1000);
// });

// const promise3 = new Promise((resolve, reject) => {
// 	setTimeout(() => {
// 		// reject("3. Promise rejected");
// 		resolve("3. Oh and this, too");
// 	}, 1000);
// });

// Promise.all([promise1, promise2, promise3])
// 	.then((values) => console.table("✅ ", values))
// 	.catch((err) => console.log("❌ ", err));

// console.log("this will be displayed first!");


















// =================================
// 👉 Finally()

// const someAsyncAction = () => {
// 	return new Promise((resolve, reject) => {
// 		// return some data
// 	})
// }

// someAsyncAction() // or fetch()!
// 	.then(() => {
// 		// do something
// 	})
// 	.catch(() => {
// 		// handle the error
// 	})
// 	.finally(() => {
// 		 // these are just examples
// 		(button.disabled = false)
// 		closeModal()
// 		hideLoading()
// 		resetForm();
// 		clearErrorMessages();
// 		showNotification("Done");
// 		logCompletion();
// 	});






// =================================
// 👉 Promises instead of callbacks

// const greeting = [
// 	"Hola",
// 	"Bonjour",
// 	"Hello",
// 	"Ahoj",
// ];

// function getGreeting(index) {
//   return new Promise (function (resolve, reject) {
//     setTimeout(() => {
//       if (typeof index !== "number") return reject("invalid index");
//       if (!greeting[index]) return reject("no greeting at index " + index);

//       console.log(`${index}. ${greeting[index]}`);
      
// 	  resolve();
//     }, 1000); 
//   })
// };

// getGreeting(0)
// 	.then(() => getGreeting(1))
// 	.then(() => getGreeting(2))
// 	.then(() => getGreeting("not a number")) // invalid index, will stop the chain
// 	.then(() => getGreeting(3))
// 	.then(() => console.log("✅ We made it!"))
// 	.catch((err) => console.log("❌ ", err));

// console.log("this will be displayed first!");




















// =================================
// 👉 Custom error messages

const user = {
	username: "Bob",
	id: 1
};

const findUserById = new Promise((resolve, reject) => {
	const id = 123

	if (user.id === id) {
		resolve(user.username);
	} else {
		reject({
			status: 500,
			message: "User does not exist",
		});
	}
});

findUserById
	.then((user) => {
		console.log("✅ Username:", user);
	})
	.catch((err) => console.log("❌", err.status, err.message));

console.log("this will be displayed first!");

