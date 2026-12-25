//TASK N

function palindromCheck(a: string) {
    const splitWord = a.split("").reverse().join("");
    if (a === splitWord) {
        return true;
    } else {
        return false;
    }
}
console.log(palindromCheck("dad"));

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