/* Project Standards:
- Logging standards
- Naming standards
    function, method, variable => CAMEL  goHome
    class, => PASCAL                     MemberService
    folder, file => KEBAB
    css => SNAKE                         button_style
- Error handling
*/

/*
    Traditional Api
    Rest Api
    GraphQL Api
    ...
*/

/*
    Traditional FD => BSSR (Admin) => EJS
    Modern FD      => SPA (User) => REACT

*/

//TASK Q

function hasProperty(obj: object, str: string): boolean {
    if (str in obj) {
        return true;
    } else {
        return false;
    }
}
console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));
console.log(hasProperty({ name: "BMW", model: "M3" }, "year"));

//TASK P

// function objectToArray(object: any) {
//     return Object.entries(object);
// }

// console.log(objectToArray(({ a: 10, b: 20 })));

//TASK O

// function calculateSumOfNumbers(numbers: any[]): number {
//     let total = 0;

//     for (let i = 0; i < numbers.length; i++) {
//         if (typeof numbers[i] === 'number') {
//             total += numbers[i];
//         }
//     }
//     return total;
// }

// console.log(calculateSumOfNumbers([10, '10', { son: 10 }, true, 35]));


//TASK N

// function palindromCheck(a: string) {
//     const splitWord = a.split("").reverse().join("");
//     if (a === splitWord) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(palindromCheck("dad"));

//TASK M
// function getSquareNumbers(arr: number[]) {
//     let result: {
//         number: number;
//         square: number
//     }[] = [];

//     for (let i = 0; i < arr.length; i++) {
//         let obj = { number: arr[i], square: arr[i] ** 2 };
//         result[i] = obj;
//     }

//     return result;
// }

// console.log(getSquareNumbers([1, 2, 3]));