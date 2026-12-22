//TASK M
function getSquareNumbers(arr: number[]) {
    let result: {
        number: number;
        square: number
    }[] = [];

    for (let i = 0; i < arr.length; i++) {
        let obj = { number: arr[i], square: arr[i] ** 2 };
        result[i] = obj;
    }

    return result;
}

console.log(getSquareNumbers([1, 2, 3]));