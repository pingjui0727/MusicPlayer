const myAudio = document.getElementById("myAudio");

// funButton
const btnPlay = document.getElementById("btnPlay");
const btnMute = document.getElementById("btnMute");
const btnStop = document.getElementById("btnStop");
const btnNextAudio = document.getElementById("btnNextAudio");
const btnLastAudio = document.getElementById("btnLastAudio");
const btnForward = document.getElementById("btnForward");
const btnBackward = document.getElementById("btnBackward");
const progressBar = document.getElementById("progressBar");
const progress = document.getElementById("progress");
const addAudio = document.getElementById("addAudio");
const funBtn = document.getElementById("funBtn");
const btnLoop = document.getElementById("btnLoop");

// 歌曲資訊
const audioName = document.getElementById("audioName");
const playStatus = document.getElementById("playStatus");

// 刪除功能的menu
const customMenu = document.getElementById("customMenu");

// 進度條時間狀態
const audioTimeState = document.getElementById("audioTimeState");
const audioDuration = document.getElementById("audioDuration");

// 下拉式選單
const audioDropDownMenu = document.getElementById("audioDropDownMenu");

// volControl
const volRangeBar = document.getElementById("volRangeBar");

// 建立audio list
const audioList = [
    { name: "瞳をとじて", src: "music/Hitomi_wo_Tojite.mp3" },
    { name: "JANE DOE", src: "music/JANE_DOE.mp3" },
    { name: "常熱", src: "music/常熱.mp3" },
    { name: "Burning Friday Night", src: "music/Burning_Friday_Night.mp3" },
    { name: "Rain", src: "music/Rain.mp3" },
    { name: "トドメの一撃", src: "music/todome_no_ichigeki.mp3" }
];


let isPlaying = false;
// 預設播放
myAudio.src = audioList[0].src;

// 預設歌曲注入
const audioMenu = () => {
    audioDropDownMenu.innerHTML = audioList.map((song) =>
        `<li><button class="dropdown-item" type="button" data-src="${song.src}"
        >${song.name}</button></li>`
    ).join('');
};
audioMenu();

// 更新歌曲資訊
const updateAudioInfo = () => {
    const currentSrc = myAudio.getAttribute('src');
    const currentSong = audioList.find((song) => song.src === currentSrc);

    if (currentSong) {
        audioName.textContent = currentSong.name;
    }
    else {
        audioName.textContent = "未選擇歌曲";
    }

    if (isPlaying) {
        playStatus.textContent = "播放中";
    }
    else {
        playStatus.textContent = "暫停";
    }

    if (audioList.length === 0) {
        playStatus.textContent = "未匯入音訊";
    }
};
updateAudioInfo();

// 更新選單狀態
const renderPlayMenu = () => {
    audioDropDownMenu.innerHTML = audioList.map((song) =>
        `<li><button class="dropdown-item" type="button" data-src="${song.src}">${song.name}</button></li>`
    ).join('');
    updateAudioInfo();
};

let targetSrc = null;
// 右鍵顯示menu
audioDropDownMenu.addEventListener('contextmenu', (e) => {
    const song = e.target.closest('.dropdown-item');
    if (!song) {
        return;
    }
    e.preventDefault();

    targetSrc = song.dataset.src;

    customMenu.style.left = e.pageX + "px";
    customMenu.style.top = e.pageY + "px";
    customMenu.style.display = 'block';
})

// 點擊其他位置時隱藏menu
document.addEventListener('click', (e) => {
    customMenu.style.display = 'none';
});

//刪除歌曲 
const deleteSong = () => {
    const index = audioList.findIndex((song) => song.src === targetSrc);
    audioList.splice(index, 1);

    if (myAudio.getAttribute('src') === targetSrc) {
        pauseAudio();
        myAudio.removeAttribute('src');
        myAudio.load();
        if (audioList.length > 0) {
            if (index === audioList.length) {
                myAudio.src = audioList[0].src;
            }
            else {
                myAudio.src = audioList[index].src;
            }
            if (isPlaying) {
                playAudio();
                btnPlay.className = "icon-pause";
            }
        }
        updateAudioInfo();
    }
    customMenu.style.display = 'none';
    renderPlayMenu();
};

// 新增歌曲
addAudio.addEventListener('change', (e) => {
    const file = e.target.files[0];

    const lastDot = file.name.lastIndexOf('.');
    audioList.push({
        name: file.name.substring(0, lastDot),
        src: URL.createObjectURL(file)
    });
    addAudio.value = '';
    renderPlayMenu();
})

// 更換歌曲
audioDropDownMenu.addEventListener('click', (e) => {
    const song = e.target.closest('.dropdown-item');
    if (!song) {
        return;
    }

    //e.target.dataset.名稱 -> 讀取 data- 屬性
    myAudio.src = song.dataset.src;

    //播放判斷
    if (isPlaying) {
        playAudio();
        btnPlay.className = "icon-pause";
    }
    updateAudioInfo();

});

// 自動播放
myAudio.addEventListener('ended', (e) => {
    const index = audioList.findIndex((song) => song.src === myAudio.getAttribute('src'));
    myAudio.src = audioList[index + 1].src;
    playAudio();
})

// tooltip
const tooltip = new bootstrap.Tooltip(btnPlay, {
    trigger: 'hover'
});
btnPlay.addEventListener('click', (e) => {
    tooltip.hide();
});

const allButtons = document.querySelectorAll('button');
allButtons.forEach((btn) => {
    btn.addEventListener('mouseleave', () => {
        const tooltipInstance = bootstrap.Tooltip.getInstance(btn);

        if (tooltipInstance) {
            tooltipInstance.hide();
        }
    });
});

// 播放 
const playAudio = () => {
    myAudio.play();
    isPlaying = true;
    // class 替代
    btnPlay.className = "icon-pause";
    tooltip.setContent({ '.tooltip-inner': '暫停' });
    btnPlay.onclick = pauseAudio;
    updateAudioInfo();
}

myAudio.addEventListener('ended', (e) => {
    if (isLoop === false) {
        pauseAudio();
    }
})

// 暫停
const pauseAudio = () => {
    myAudio.pause();
    isPlaying = false;
    btnPlay.className = "icon-play2";
    tooltip.setContent({ '.tooltip-inner': '播放' });
    btnPlay.onclick = playAudio;
    updateAudioInfo();
}

// 停止
const stopAudio = () => {
    pauseAudio();
    isPlaying = false;
    myAudio.currentTime = 0;
    updateAudioInfo();
}

// 下一首
const nextAudio = () => {
    const index = audioList.findIndex((song) => song.src === myAudio.getAttribute('src'));
    if (index === audioList.length - 1) {
        myAudio.src = audioList[0].src;
    }
    else {
        myAudio.src = audioList[index + 1].src;
    }
    if (isPlaying) {
        playAudio();
        btnPlay.className = "icon-pause";
    }
    updateAudioInfo();
}

// 上一首
const lastAudio = () => {
    const index = audioList.findIndex((song) => song.src === myAudio.getAttribute('src'))
    if (index === 0) {
        myAudio.src = audioList[audioList.length - 1].src;
    }
    else {
        myAudio.src = audioList[index - 1].src;
    }
    if (isPlaying) {
        playAudio();
        btnPlay.className = "icon-pause";
    }
    updateAudioInfo();
}

// 快進
const forward = () => {
    myAudio.currentTime += 10;
}

// 倒退
const backward = () => {
    myAudio.currentTime -= 10;
}

// 靜音
const muteAudio = () => {
    myAudio.muted = !myAudio.muted;
    if (myAudio.muted === false) {
        btnMute.className = "icon-volume-medium";
    }
    else {
        btnMute.className = "icon-volume-mute2";
    }
}

let isLoop = false;
// 單曲循環
const toggleLoop = () => {
    isLoop = !isLoop;
    myAudio.loop = isLoop;

    if (isLoop) {
        btnLoop.style.color = "#2ab91dcc";
    } else {
        btnLoop.style.color = "#ffffff";
    }
}

// 取得時間格式
function getTimeFormat(t) {

    var min = Math.floor(t / 60);
    var sec = Math.floor(t) % 60;

    // min = min < 10 ? "0" + min : min;
    sec = sec < 10 ? '0' + sec : sec;
    return min + ':' + sec;
}

//進度狀態
const timeState = setInterval(() => {
    if (!myAudio.duration) {
        progressBar.style.width = "0%";
        audioTimeState.textContent = "0:00";
        audioDuration.textContent = "0:00";
        return;
    }

    audioTimeState.innerHTML = getTimeFormat(myAudio.currentTime);
    progressBar.style.width = (myAudio.currentTime / myAudio.duration) * 100 + '%';
    audioDuration.innerHTML = getTimeFormat(myAudio.duration);
}, 20)

// 點擊進度條跳轉音樂時間
progress.addEventListener('click', (e) => {
    // 取得進度條在畫面的寬度
    const rect = progress.getBoundingClientRect();
    const clickX = e.clientX - rect.left; // 滑鼠點擊處相對進度條左側的距離
    const totalWidth = rect.width;        // 進度條總寬度

    // 計算點擊位置的百分比
    const percentage = clickX / totalWidth;

    // 設定音樂的當前時間 = 總時長 * 百分比
    myAudio.currentTime = percentage * myAudio.duration;
});

// 音量調節
const setVolume = () => {
    myAudio.volume = volRangeBar.value / volRangeBar.max;
}

// 初始音量
const setInitVolume = () => {
    const volDefault = 0.2;
    volRangeBar.value = volDefault * 100;
    setVolume();
}

// 呼叫設定初始音量
setInitVolume();



