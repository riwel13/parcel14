function delayedPromise (value, delay) {
    return new Promise(res => {
        setTimeout(() => res(value), delay)
    })
}

const array = [
    delayedPromise("1", 1000), 
    delayedPromise("2", 2000),
    delayedPromise("3", 3000),
    delayedPromise("4", 4000),
    delayedPromise("5", 5000)]

Promise.all(array)
.then(res => console.log(res))
.catch(error => console.log(error))

//

function randomDelay (value) {
    const delay = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000;
    return new Promise(res => {
        setTimeout(() => res(value), delay)
    })
}

const array2 = [
    randomDelay("1"),
    randomDelay("2"),
    randomDelay("3"),
    randomDelay("4"),
    randomDelay("5"),
]

Promise.race(array2)
.then(res => console.log(res))
.catch(error => console.log(error))

//