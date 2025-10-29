const day = document.getElementById('days')
const hour = document.getElementById('hours')
const minute = document.getElementById('minutes')
const second = document.getElementById('seconds')

const countDown = new Date('30 Dec, 2025').getTime()


const x = setInterval(() => {
    const current = new Date().getTime()
    const position = countDown - current

    const days = Math.floor((position) / (1000 * 24 * 60 * 60))
    const hours = Math.floor((position % (1000 * 24 * 60 * 60)) / (1000 * 60 * 60))
    const minutes = Math.floor((position % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((position % (1000 * 60)) / (1000))

    day.innerText = days
    hour.innerText = hours
    minute.innerText = minutes
    second.innerText = seconds

    if (days < 10) {
        day.innerText = `0${days}`
    }
    if (hours < 10) {
        hour.innerText = `0${hours}`
    }
    if (minutes < 10) {
        minute.innerText = `0${minutes}`
    }
    if (seconds < 10) {
        second.innerText = `0${seconds}`
    }

    if (position < 0) {
        day.innerText = '00'
        hour.innerText = '00'
        minute.innerText = '00'
        second.innerText = '00'
    }
}, 1000);
