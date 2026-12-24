const start = Date.now()
const duration = 10 * 60 * 1000
let count = 0

console.log('Execution started:', new Date().toISOString())

const timer = setInterval(() => {
    count++

    const elapsed = Math.floor((Date.now() - start) / 1000)
    const remaining = Math.max(0, 600 - elapsed)

    console.log(`Iteration: ${count} | Elapsed: ${elapsed}s | Remaining: ${remaining}s`)

    if (Date.now() - start >= duration) {
        clearInterval(timer)
        console.log('Execution completed:', new Date().toISOString())
        process.exit(0)
    }
}, 1000)
