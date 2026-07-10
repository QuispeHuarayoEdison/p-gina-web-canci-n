const audio = document.getElementById('track');
const lyricDisplay = document.getElementById('lyric-display');
const stickman = document.getElementById('stickman');

// 0.0 significa que arranca de inmediato con la primera estrofa de golpe al dar play
const START_TIME = 0.0;

// SISTEMA DE ADAPTACIÓN EN TIEMPO REAL:
// El navegador acopla magnéticamente los fragmentos de texto al audio original.
const payphoneLyrics = [
    { time: 0.0, text: "I'm at a payphone, tryin' to call home", action: "calling" },
    { time: 4.2, text: "All of my change I spent on you", action: "calling" },
    { time: 8.8, text: "Where have the times gone? Baby, it's all wrong", action: "dancing" },
    { time: 12.5, text: "Where are the plans we made for two?", action: "dancing" },
    { time: 17.5, text: "Yeah, I, I know it's hard to remember", action: "normal" },
    { time: 20.5, text: "The people we used to be", action: "normal" },
    { time: 23.0, text: "It's even harder to picture", action: "turned-back" },
    { time: 25.8, text: "That you're not here next to me", action: "turned-back" },
    { time: 27.5, text: "You say it's too late to make it", action: "normal" },
    { time: 29.8, text: "But is it too late to try?", action: "normal" },
    { time: 31.8, text: "And in our time that you wasted", action: "normal" },
    { time: 33.8, text: "All of our bridges burned down", action: "normal" },
    { time: 35.8, text: "I've wasted my nights, you turned out the lights", action: "paralyzed" },
    { time: 40.5, text: "Now I'm paralyzed", action: "paralyzed" },
    { time: 43.5, text: "Still stuck in that time when we called it love", action: "normal" },
    { time: 47.5, text: "But even the Sun sets in paradise", action: "normal" },
    { time: 52.0, text: "I'm at a payphone, tryin' to call home", action: "dancing" },
    { time: 56.8, text: "All of my change I spent on you", action: "dancing" },
    { time: 60.5, text: "Where have the times gone? Baby, it's all wrong", action: "dancing" },
    { time: 65.2, text: "Where are the plans we made for two?", action: "dancing" },
    { time: 69.0, text: "If happy-ever-after did exist", action: "dancing" },
    { time: 73.8, text: "I would still be holdin' you like this", action: "dancing" },
    { time: 78.5, text: "All those fairytales are full of it", action: "dancing" },
    { time: 82.2, text: "One more stupid love song, I'll be sick. Oh", action: "paralyzed" },
    { time: 88.0, text: "You turned your back on tomorrow", action: "turned-back" },
    { time: 90.5, text: "'Cause you forgot yesterday", action: "turned-back" },
    { time: 93.2, text: "I gave you my love to borrow", action: "normal" },
    { time: 95.0, text: "But you just gave it away", action: "normal" },
    { time: 97.8, text: "You can't expect me to be fine (oh)", action: "normal" },
    { time: 99.5, text: "I don't expect you to care (yeah)", action: "normal" },
    { time: 101.2, text: "I know I said it before, but all of our bridges burned down", action: "normal" },
    { time: 106.0, text: "I've wasted my nights, you turned out the lights", action: "paralyzed" },
    { time: 110.0, text: "Now I'm paralyzed (oh)", action: "paralyzed" },
    { time: 113.0, text: "Still stuck in that time when we called it love", action: "normal" },
    { time: 117.5, text: "But even the Sun sets in paradise", action: "normal" },
    { time: 122.0, text: "I'm at a payphone, tryin' to call home", action: "dancing" },
    { time: 125.8, text: "All of my change I spent on you (oh, oh)", action: "dancing" },
    { time: 130.5, text: "Where have the times gone? Baby, it's all wrong", action: "dancing" },
    { time: 135.2, text: "Where are the plans we made for two? (Yeah)", action: "dancing" },
    { time: 139.0, text: "If happy-ever-after did exist", action: "dancing" },
    { time: 143.8, text: "I would still be holdin' you like this", action: "dancing" },
    { time: 147.5, text: "And all those fairytales are full of it", action: "dancing" },
    { time: 152.2, text: "One more stupid love song, I'll be sick", action: "paralyzed" },
    { time: 156.0, text: "Now I'm at a payphone (payphone, payphone) Ooh, yeah, yeah", action: "calling" },
    { time: 165.5, text: "Now, baby, don't hang up so I can tell you what you need to know", action: "calling" },
    { time: 173.2, text: "Baby, I'm begging you, just please, don't go so I can tell you what you need to know", action: "calling" },
    { time: 183.0, text: "Yeah, I, I'm at a payphone, tryin' to call home", action: "dancing" },
    { time: 186.8, text: "All of my change I spent on you (woo)", action: "dancing" },
    { time: 191.5, text: "Where have the times gone? Baby, it's all wrong (right)", action: "dancing" },
    { time: 195.2, text: "Where are the plans we made for two? (Ooh, ooh, ooh)", action: "dancing" },
    { time: 200.1, text: "If happy-ever-after did exist", action: "dancing" },
    { time: 204.8, text: "I would still be holdin' you like this", action: "dancing" },
    { time: 209.5, text: "And all these fairytales are full of it", action: "dancing" },
    { time:213.2, text: "One more stupid love song, I'll be sick", action: "paralyzed" },
    { time: 217.0, text: "Yeah, now I'm at a payphone", action: "calling" }
];
audio.addEventListener('play', () => {
    if (audio.currentTime < START_TIME) {
        audio.currentTime = START_TIME;
    }
});

audio.addEventListener('timeupdate', () => {
    const currentTime = audio.currentTime;
    let activeLine = "🎵 [Música] 🎵";
    let activeAction = "normal";

    // Motor inteligente de búsqueda de la línea correspondiente al segundo actual
    for (let i = 0; i < payphoneLyrics.length; i++) {
        if (currentTime >= payphoneLyrics[i].time) { 
            activeLine = payphoneLyrics[i].text;
            activeAction = payphoneLyrics[i].action;
        }
    }

    // Cambiar texto de la pantalla de forma fluida
    if (lyricDisplay.innerText !== activeLine) {
        lyricDisplay.classList.remove('active');
        setTimeout(() => { 
            lyricDisplay.innerText = activeLine; 
            lyricDisplay.classList.add('active'); 
        }, 30);
    }

    // Cambiar la coreografía del Stickman en base a la línea de tiempo
    stickman.className = "stickman-container " + activeAction;
});
