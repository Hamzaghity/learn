// let myNmber = "15a";
// let validNumer = Number(myNmber);
// console.log(validNumer);

// let str = "hussein";
// console.log(str.length);

// let name = prompt("enter your name:");
// let age = prompt("enter your age:");
// let police= prompt("are u police (yes/no):");

// police = police.toLowerCase();
// let validNumer = Number(age);
// console.log(validNumer);
// console.log(name.length);

// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// let oppo = prompt("Enter operator (+, -, *, /)");

// // if (isNaN(num1) || isNaN(num2)) {
// //     console.log("Please enter valid numbers");
// // }
// // else {
// //     switch (oppo) {
// //         case "+":
// //             console.log(num1 + num2);
// //             break;

// //         case "-":
// //             console.log(num1 - num2);
// //             break;

// //         case "*":
// //             console.log(num1 * num2);
// //             break;

// //         case "/":
// //             if (num2 === 0) {
// //                 console.log("Cannot divide by zero");
// //             } else {
// //                 console.log(num1 / num2);
// //             }
// //             break;

// //         default:
// //             console.log("Invalid operator. Use +, -, *, or /");
// //     }
// // }

// let day ;
// switch (new Date().getDay())
// {
//     case 0:
//         day="sunday"
//         break;
//     case 1:
//         day= "monday"
//         break;
//      case 2:
//         day="tuesday"
//         break;
//     case 3:
//         day= "wednesday"
//         break;
//     case 4:
//         day="thursday"
//         break;
//     case 5:
//         day= "friday"
//         break;
//     case 6:
//         day ="saturday"
//         break;
//     default:
//         console.log("invalid date");
//         break;
// }

// console.log(day);

// var count =0;
// while(count <10){
//     console.log(count);
//     count++;
// }

// for (var count =0 ; count < 10 ; count++)
//         console.log(count);

// var j,j;
// let sum;
// for(i=0 , j=10 ; i<10 ; i++ , j++)
//     sum +=i*j;

// for(var i=0 ; i<=100 ; i++)
//    { if(i<=50)
//     console.log(i);
//     else
//         break;
//    }
// for(var i=0 ; i<=100 ; i++)
//    {
//     if(i<=50 || i>=60)
//     console.log(i);
//     else
//       continue;
//    }

// let randoms = Math.floor(Math.random()*10)+1;
// let x=true;
// do{
//     let num = Number(prompt("enter number"))
//     if(num>randoms)
//         alert("too high");
//     else if (num<randoms)
//         alert("too low");
//     else if (num==randoms)
//         {
//         alert("correct");
//         x=false ;
//     }
//     else alert("enter a valid number")
// }while(x)

// let playAgain = true ;

// while(plaAgain){
//     let randomNumber = Math.floor(Math.random()*10)+1;
//     let validAttempts = 0;
//     let guessedCorrectly = false;
//     let gameCancelled = false;

// while(validAttempts <5 && !guessedCorrectly){
//     let guessInput =prompt("Guess number between 1 and 10");

//     if(guessInput === null){
//         gameCancelled=true;
//         break;
//     }
//     let guess= Number(guessInput);
//     if( !Number.isInteger(guess) || guessInput.trim() === "" || guess<1 || guess >10 )
//     {
//         alert("invalid guess enter a number fro, 1-10")
//         continue;
//     }
//     validAttempts++;
//     if(guess >randomNumber)
//         alert("too high");
//     else if (guess<randomNumber)
//         alert("too low")
//     else{
//         guessedCorrectly=true;
//         alert(`congrats you guessed the number ${validAttempts} `);
//     }
// }
// if(gameCancelled)
// {
//     alert("number guessing game concelled ");
//     break;
// }
// if(!guessedCorrectly)
//     alert(`you used all five valid attempt`);
// playAgain=confirm("would u like to go more");

// }

// let name = prompt("Enter your name");
// let numCourses = prompt("how many subject u hava");
// let sum = 0;
// let x = 0;
// let b = 0;
// let c = 0;
// for (var i = 1; i < numCourses + 1; i++) {
//   while (true) {
//     x = prompt(`enter your grade for subject ${i}:`);
//     if (x < 0 || x >= 100) {
//       prompt("invalid grade");
//     } else break;
//   }

//   if (x > b) continue;
//   else b = x;
//   if (x < c) c = x;
//   else continue;

//   sum += x;
// }

// prompt(`Student Name: ${name}`);
// prompt(`number of subject: ${numCourses}`);
// prompt(`total grade ${sum}`);
// prompt(`avarge ${sum / numCourses}`);
// prompt(`lowest ${c}`);
// prompt(`higher ${b}`);





let name = prompt("Enter ur name : ");
let subject =Number(prompt("enter number of subject"));
let sum=0;
let highest=0;
let lowest=100;
for(let i=1 ; i<=subject;i++ )
{
    let x=Number(prompt("enter your grade in subject "+ i +" :"));
    while(x<0 || x>100)
    {
        alert("invalid number");
        x=Number(prompt("enter your grade in subject "+ i +" :"));
    }
    sum+=x;
    if(x>highest)
        highest=x;
    if(x<lowest)
        lowest=x;
}

let avarge=sum/subject;
let status;
if(avarge<50)
    status="f"
else if(avarge<60)
    status="e"
else if(avarge<70)
    status="d"
else if(avarge<80)
    status="c"
else if(avarge<90)
    status="b"
else 
    status="a"

alert(
"student name:"+name+"\n"+
"numbersubject:"+subject+"\n"+
"total grade:"+sum+"\n"+
"lowest:"+lowest+"\n"+
"hiehgst:"+highest+"\n"+
"status:"+status+"\n"+
"avarage:"+avarge+"\n"

)