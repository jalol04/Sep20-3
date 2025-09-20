// while loop = repeat some code WHILE some code is true

let userName = "";

// while(userName == "" || userName === null){
//     userName = window.prompt("Enter your username")
// }
// console.log(`Hello ${userName}`) 

// do{
//     userName = window.prompt("Enter your username");
// }while(userName == "" || userName == null)

let loggedIn = true;
let password;
let myUsername;


do{
    userName = window.prompt("Enter your username")
    password = window.prompt("Enter your password")

    if(userName === "james" && password ==='123'){
        console.log("hey, You are logged in")
        loggedIn = true;
    }else{
        console.log("You password or username is incorrect")
    }
}while(!loggedIn)
   