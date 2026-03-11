function sumTwoLargest(arr) {
    if (arr.length < 2) {
        return "Array need at least 2 number!";
    }
    let max1 = -Infinity
    let max2 = -Infinity

    for (const num of arr) {
        if (num > max1) {
            max2 = max1
            max1 = num
        }
        else if (num > max2) {
            max2 = num
        }
    }
    return max1 + max2
}

function run() {
    const arrs = [
        [1, 4, 2, 3, 5],
        [10, 8, 7, 6],
        [5, 5, 5],
        [-1, -2, -3, -4]
    ]

    console.log("Test case 1: ")
    console.log("Input: " + arrs[0])
    console.log("Output: " + sumTwoLargest(arrs[0]))

    console.log("Test case 2: ")
    console.log("Input: " + arrs[1])
    console.log("Output: " + sumTwoLargest(arrs[1]))

    console.log("Test case 3: ")
    console.log("Input: " + arrs[2])
    console.log("Output: " + sumTwoLargest(arrs[2]))

    console.log("Test case 4: ")
    console.log("Input: " + arrs[3])
    console.log("Output: " + sumTwoLargest(arrs[3]))
}
run();