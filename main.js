import dayjs from "dayjs";

const finalDate = dayjs('2026-03-31');
const daysNode = document.getElementById("days");
const hoursNode = document.getElementById("hours");
const minutesNode = document.getElementById("minutes");
const secondsNode = document.getElementById("seconds");

setInterval(() => {
    const daysLeft = finalDate.diff(dayjs(), 'days');
    const hoursLeft = finalDate.diff(dayjs(), 'hours');
    const minutesLeft = finalDate.diff(dayjs(), 'minutes');
    const secondsLeft = finalDate.diff(dayjs(), 'seconds');

    daysNode.innerText = daysLeft;
    hoursNode.innerText = hoursLeft;
    minutesNode.innerText = minutesLeft;
    secondsNode.innerText = secondsLeft;
}, 1000)
