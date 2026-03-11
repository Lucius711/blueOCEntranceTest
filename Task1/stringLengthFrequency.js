function mostFrequentLengthString(arr) {
    const freq = {};

    for (const s of arr) {
        const len = s.length;
        freq[len] = (freq[len] || 0) + 1;
    }

    const maxFreq = Math.max(...Object.values(freq));

    const targetLengths = Object.keys(freq)
        .filter(k => freq[k] === maxFreq)
        .map(Number);

    return arr.filter(s => targetLengths.includes(s.length));
}

function run() {
    const tests = [
        ['a', 'ab', 'abc', 'cd', 'def', 'gh'],
        ['hi', 'to', 'be', 'cat', 'dog'],
        ['x', 'y', 'z'],
        ['aa', 'bb', 'ccc', 'ddd', 'ee'],
        ['one', 'two', 'three', 'four', 'six']
    ]
    tests.forEach((test, index) => {
        const result = mostFrequentLengthString(test)

        console.log("Test case", index + 1)
        console.log("Input:", test)
        console.log("Output:", result)
    })
}
run();