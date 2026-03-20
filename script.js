let sentence = "The quick brown fox jumps over the lazy dog";
let startTime, timer;

document.getElementById("sentence").innerText = sentence;

function startTest() {
    let input = document.getElementById("input").value;

    if (!startTime) {
        startTime = new Date();
        timer = setInterval(updateTime, 1000);
    }

    if (input === sentence) {
        finishTest();
    }
}

function updateTime() {
    let now = new Date();
    let seconds = Math.floor((now - startTime) / 1000);
    document.getElementById("time").innerText = "Time: " + seconds + "s";
}

function finishTest() {
    clearInterval(timer);

    let endTime = new Date();
    let timeTaken = (endTime - startTime) / 1000;

    let words = sentence.split(" ").length;
    let wpm = Math.round((words / timeTaken) * 60);

    document.getElementById("result").innerText =
        "🎉 Speed: " + wpm + " WPM";

    startTime = null;
}

function resetTest() {
    document.getElementById("input").value = "";
    document.getElementById("result").innerText = "";
    document.getElementById("time").innerText = "Time: 0s";
    startTime = null;
    clearInterval(timer);
}