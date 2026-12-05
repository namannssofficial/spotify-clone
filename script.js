let currentSong = new Audio()
function restartWebPage() {
    location.reload();
}
document.addEventListener("DOMContentLoaded", () => {
    const restartButton = document.querySelector(".home");
    if (restartButton) {
        restartButton.addEventListener("click", restartWebPage);
    }
});
let getSonglink;
let arrFolderSong;
let Media = window.matchMedia("(max-width: 1302px)");
let Media2 = window.matchMedia("(max-width: 1888px)");
const browseHandler = (Media, Media2) => {
    let search = document.querySelector('.search');
    let line = document.querySelector('.line')
    let existingBrowse = document.querySelector('.brow');

    if (Media.matches && !existingBrowse) {
        let brow = document.createElement('div');
        brow.classList.add('brow'); 
        brow.innerHTML = `
                          <div class='imgBrowse'>
                              <img src='logo/Browse.svg' alt=''>
                          </div>`;
        search.append(brow);
        line.style.display = 'block'
        let Browse = document.querySelector('.brow');
        let btnleft = document.querySelector('.left');
        Browse.addEventListener('click',()=>{
            btnleft.classList.toggle("btnHtde")
        })
    } 
    
    if (Media2.matches && existingBrowse) {
        existingBrowse.remove();
        line.style.display = 'none'
    }
};
function formatTime(seconds) {
    let totalSeconds = Math.floor(seconds);
    let hours = Math.floor(totalSeconds / 3600);
    totalSeconds %= 3600;
    let minutes = Math.floor(totalSeconds / 60);
    let secs = totalSeconds % 60;
    let formattedHours = hours > 0 ? String(hours).padStart(2, '0') + ':' : ''; 
    let formattedMinutes = String(minutes).padStart(2, '0');
    let formattedSeconds = String(secs).padStart(2, '0');
    return formattedHours + formattedMinutes + ':' + formattedSeconds;
}
let getSong = async (folder)=>{
    let song  = await fetch("http://127.0.0.1:3000/song/");
    let response = await song.text();
    let div = document.createElement('div');
    div.innerHTML = response;
    let A = div.getElementsByTagName('a')
    let arrSong = []
    for (const song of A) {
        if(song.href.endsWith('.mp3')){
            arrSong.push(song.href.split("/song/")[1].split('spotifydown.com')[1])
        }
    }
    return arrSong;
}
let getfolder = async ()=>{
    let song  = await fetch("http://127.0.0.1:3000/song/folder");
    let response = await song.text();
    let div = document.createElement('div');
    div.innerHTML = response;
    let A = div.getElementsByTagName('a')
    let arrSong = []
    for (const song of A) {
        if(song.href.endsWith('.folder/')){
            arrSong.push(song.href.split("/song/folder/")[1])
        }
    }

    return arrSong;
}
let getfolderSong = async ()=>{
    let getfolderName = await getfolder();
    let songLinks = []; 
    for (const folderName of getfolderName) {
        let getfolderSongLink = await fetch(`http://127.0.0.1:3000/song/folder/${folderName}`);
        let response = await getfolderSongLink.text();
        let div = document.createElement('div');
        div.innerHTML = response
        let A = div.getElementsByTagName('a')
        let arrSong = []
        for (const song of A) {
            if(song.href.endsWith('.mp3')){
                arrSong.push(song.href.split("/song/folder/")[1])
            }
        }
        songLinks.push(...arrSong)
    }
    return songLinks
}
const playMusic = async (track,pause=false)=>{
    let audio;
    getSonglink = await getSong()
    for (const Songlink of getSonglink) {
        if(Songlink.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim() == track){
           currentSong.src = `/song/spotifydown.com${Songlink}`
           currentSong.play();
           play.src = 'logo/pose.svg'
           document.querySelector('.songInfo').innerHTML = `<div class="song-btn-img">
                                                                <img id="songimg" src="http://127.0.0.1:3000/song/songimg/${Songlink.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt=""> 
                                                            </div>
                                                            <div class="songNameArtist">
                                                                <div class="song">
                                                                    <p>${track}</p>
                                                                </div>
                                                                <div class="Artist">
                                                                    <p>Album • ${Songlink.replaceAll("%20"," ").split('-')[0].trim().replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                </div>
                                                            </div>`
            document.querySelector('.cardBtn').addEventListener('click',()=>{
                document.querySelector('.boxMobile').innerHTML = `<div class="cardMobile">
                                                                        <div class="MobileSongImg">
                                                                            <img id="songImage" src="http://127.0.0.1:3000/song/songimg/${Songlink.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt="">
                                                                        </div>
                                                                        <div class="MobileNameSong">
                                                                            <div class="ArtistSong">
                                                                                <p>${track}</p>
                                                                            </div>
                                                                            <div class="ArtistName">
                                                                                <p>${Songlink.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                            </div>
                                                                        </div>
                                                                </div>`
                function setBackgroundFromImage() {
                    const img = document.getElementById('songImage');
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    img.onload = () => {
                        canvas.width = img.width;
                        canvas.height = img.height;
                        ctx.drawImage(img, 0, 0, img.width, img.height);
                        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                        let r = 0, g = 0, b = 0, count = 0;

                        for (let i = 0; i < imageData.length; i += 4) {
                            r += imageData[i];
                            g += imageData[i + 1];
                            b += imageData[i + 2];
                            count++;
                        }
                        r = Math.floor(r / count);
                        g = Math.floor(g / count);
                        b = Math.floor(b / count);
                        const rgbaColor = `rgba(${r}, ${g}, ${b})`;
                        document.querySelector('.cardMobile').style.backgroundColor = rgbaColor;
                    };
                    img.crossOrigin = "anonymous";
                }
                setBackgroundFromImage()
            })
        }
    }
};
let playSong = async ()=>{
    let song = await getSong()
    playMusic(currentSong,true)
    let songUl = document.querySelector(".songCard").getElementsByTagName('ul')[0];
    for (const songs of song) {
        songUl.innerHTML = songUl.innerHTML + `<li>
                                                    <div class="song-btn-img">
                                                        <img id="songimg" src="http://127.0.0.1:3000/song/songimg/${songs.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt=""> 
                                                    </div>
                                                    <div class="songNameArtist">
                                                        <div class="song">
                                                            <p>${songs.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                        </div>
                                                        <div class="Artist">
                                                            <p>Album  • ${songs.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                        </div>
                                                    </div>
                                                </li>`
    }
    Array.from(document.querySelectorAll('li')).forEach(songDiv=>{

        songDiv.addEventListener('click',element=>{
            playMusic(songDiv.getElementsByTagName('p')[0].innerHTML.trim())
        })
    });
    play.addEventListener('click',()=>{
        if(currentSong.paused){
            currentSong.play()
            play.src = 'logo/pose.svg'
        }else{
            currentSong.pause()
            play.src = 'logo/playsong.svg'
        }
    })
    currentSong.addEventListener('timeupdate',()=>{
        document.querySelector('.startingTime').innerHTML = `${formatTime(currentSong.currentTime)}`
        document.querySelector('.endingTime').innerHTML = `${formatTime(currentSong.duration)}`
        document.querySelector('.circle').style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%"
    })
    document.querySelector('.seek').addEventListener('click',e=>{
        let present = (e.offsetX/e.target.getBoundingClientRect().width)*100;
        document.querySelector('.circle').style.left = present + "%"
        currentSong.currentTime = (currentSong.duration * present) /100
    })
    document.getElementById('previous').addEventListener('click',previous =()=>{
        let index = getSonglink.indexOf(currentSong.src.split('/spotifydown.com').slice(-1)[0])
        if((index-1)>=0){
            playMusic(getSonglink[index-1])
            currentSong.src = `/song/spotifydown.com${getSonglink[index-1]}`
            currentSong.play();
            document.querySelector('.songInfo').innerHTML = `<div class="song-btn-img">
                                                                <img id="songimg" src="http://127.0.0.1:3000/song/songimg/${getSonglink[index-1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt=""> 
                                                            </div>
                                                            <div class="songNameArtist">
                                                                <div class="song">
                                                                    <p>${getSonglink[index-1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                </div>
                                                                <div class="Artist">
                                                                    <p>Album • ${getSonglink[index-1].replaceAll("%20"," ").split('-')[0].trim().replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                </div>
                                                            </div>`

            document.querySelector('.cardBtn').addEventListener('click',()=>{
                document.querySelector('.boxMobile').innerHTML = `<div class="cardMobile">
                                                                        <div class="MobileSongImg">
                                                                            <img id="songImage" src="http://127.0.0.1:3000/song/songimg/${getSonglink[index-1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt="">
                                                                        </div>
                                                                        <div class="MobileNameSong">
                                                                            <div class="ArtistSong">
                                                                                <p>${getSonglink[index-1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                            </div>
                                                                            <div class="ArtistName">
                                                                                <p>${getSonglink[index-1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                            </div>
                                                                        </div>
                                                                </div>`
                function setBackgroundFromImage() {
                    const img = document.getElementById('songImage');
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    img.onload = () => {
                        canvas.width = img.width;
                        canvas.height = img.height;
                        ctx.drawImage(img, 0, 0, img.width, img.height);
                        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                        let r = 0, g = 0, b = 0, count = 0;

                        for (let i = 0; i < imageData.length; i += 4) {
                            r += imageData[i];
                            g += imageData[i + 1];
                            b += imageData[i + 2];
                            count++;
                        }
                        r = Math.floor(r / count);
                        g = Math.floor(g / count);
                        b = Math.floor(b / count);
                        const rgbaColor = `rgba(${r}, ${g}, ${b})`;
                        document.querySelector('.cardMobile').style.backgroundColor = rgbaColor;
                    };
                    img.crossOrigin = "anonymous";
                }
                setBackgroundFromImage()
            })
            
        }
    })
    document.getElementById('next').addEventListener('click',next =()=>{
        let index = getSonglink.indexOf(currentSong.src.split('/spotifydown.com').slice(-1)[0])
        if((index+1) < getSonglink.length){
            playMusic(getSonglink[index+1])
            currentSong.src = `/song/spotifydown.com${getSonglink[index+1]}`
            currentSong.play();
            document.querySelector('.songInfo').innerHTML = `<div class="song-btn-img">
                                                                <img id="songimg" src="http://127.0.0.1:3000/song/songimg/${getSonglink[index+1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt=""> 
                                                            </div>
                                                            <div class="songNameArtist">
                                                                <div class="song">
                                                                    <p>${getSonglink[index+1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                </div>
                                                                <div class="Artist">
                                                                    <p>Album • ${getSonglink[index+1].replaceAll("%20"," ").split('-')[0].trim().replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                </div>
                                                            </div>`
            document.querySelector('.cardBtn').addEventListener('click',()=>{
                document.querySelector('.boxMobile').innerHTML = `<div class="cardMobile">
                                                                        <div class="MobileSongImg">
                                                                            <img id="songImage" src="http://127.0.0.1:3000/song/songimg/${getSonglink[index+1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt="">
                                                                        </div>
                                                                        <div class="MobileNameSong">
                                                                            <div class="ArtistSong">
                                                                                <p>${getSonglink[index+1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                            </div>
                                                                            <div class="ArtistName">
                                                                                <p>${getSonglink[index+1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                            </div>
                                                                        </div>
                                                                </div>`
                function setBackgroundFromImage() {
                    const img = document.getElementById('songImage');
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    img.onload = () => {
                        canvas.width = img.width;
                        canvas.height = img.height;
                        ctx.drawImage(img, 0, 0, img.width, img.height);
                        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                        let r = 0, g = 0, b = 0, count = 0;

                        for (let i = 0; i < imageData.length; i += 4) {
                            r += imageData[i];
                            g += imageData[i + 1];
                            b += imageData[i + 2];
                            count++;
                        }
                        r = Math.floor(r / count);
                        g = Math.floor(g / count);
                        b = Math.floor(b / count);
                        const rgbaColor = `rgba(${r}, ${g}, ${b})`;
                        document.querySelector('.cardMobile').style.backgroundColor = rgbaColor;
                    };
                    img.crossOrigin = "anonymous";
                }
                setBackgroundFromImage()
            })
        }
    })
    document.querySelector('.next').addEventListener('click',()=>{
        let index = arrFolderSong.indexOf(currentSong.src.split("song/folder/").slice(-1)[0]);
        if((index+1) < arrFolderSong.length){
            currentSong.src = `/song/folder/${arrFolderSong[index+1]}`
            currentSong.play();
             play.src = 'logo/pose.svg'
           
            document.querySelector('.songInfo').innerHTML = `<div class="song-btn-img">
                                                                <img id="songimg" src="http://127.0.0.1:3000/song/folder/${arrFolderSong[index+1].split(".folder/")[0]+ '.folder/'}songimg/${arrFolderSong[index+1].split(".folder/")[1].replaceAll("spotifydown.com"," ").split('-')[1].trim().replace("%20",'').replaceAll('.mp3',".jpg").split('-')[0].trim()}" alt=""> 
                                                            </div>
                                                            <div class="songNameArtist">
                                                                <div class="song">
                                                                    <p>${arrFolderSong[index+1].split(".folder/")[1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                </div>
                                                                <div class="Artist">
                                                                    <p>Album • ${arrFolderSong[index+1].split(".folder/")[1].replaceAll("%20"," ").replaceAll("spotifydown.com"," ").split('-')[0].trim().replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                </div>
                                                            </div>`

            document.querySelector('.cardBtn').addEventListener('click',()=>{
                document.querySelector('.boxMobile').innerHTML = `<div class="cardMobile">
                                                                        <div class="MobileSongImg">
                                                                            <img id="songImage" src="http://127.0.0.1:3000/song/folder/${arrFolderSong[index+1].split(".folder/")[0]+ '.folder/'}songimg/${arrFolderSong[index+1].split(".folder/")[1].replaceAll("spotifydown.com"," ").split('-')[1].trim().replace("%20",'').replaceAll('.mp3',".jpg").split('-')[0].trim()}" alt="">
                                                                        </div>
                                                                        <div class="MobileNameSong">
                                                                            <div class="ArtistSong">
                                                                                <p>${arrFolderSong[index+1].split(".folder/")[1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                            </div>
                                                                            <div class="ArtistName">
                                                                                <p>${arrFolderSong[index+1].split(".folder/")[1].replaceAll("%20"," ").replaceAll("spotifydown.com"," ").replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                            </div>
                                                                        </div>
                                                                </div>`
                function setBackgroundFromImage() {
                    const img = document.getElementById('songImage');
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    img.onload = () => {
                        canvas.width = img.width;
                        canvas.height = img.height;
                        ctx.drawImage(img, 0, 0, img.width, img.height);
                        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                        let r = 0, g = 0, b = 0, count = 0;

                        for (let i = 0; i < imageData.length; i += 4) {
                            r += imageData[i];
                            g += imageData[i + 1];
                            b += imageData[i + 2];
                            count++;
                        }
                        r = Math.floor(r / count);
                        g = Math.floor(g / count);
                        b = Math.floor(b / count);
                        const rgbaColor = `rgba(${r}, ${g}, ${b})`;
                        document.querySelector('.cardMobile').style.backgroundColor = rgbaColor;
                    };
                    img.crossOrigin = "anonymous";
                }
                setBackgroundFromImage()
            })
            
        }
    })
    document.querySelector('.previous').addEventListener('click',()=>{
        let index = arrFolderSong.indexOf(currentSong.src.split("song/folder/").slice(-1)[0]);
        if((index-1)>=0){
            currentSong.src = `/song/folder/${arrFolderSong[index-1]}`
            currentSong.play();
            play.src = 'logo/pose.svg'
            document.querySelector('.songInfo').innerHTML = `<div class="song-btn-img">
                                                                <img id="songimg" src="http://127.0.0.1:3000/song/folder/${arrFolderSong[index-1].split(".folder/")[0]+ '.folder/'}songimg/${arrFolderSong[index-1].split(".folder/")[1].replaceAll("spotifydown.com"," ").split('-')[1].trim().replace("%20",'').replaceAll('.mp3',".jpg").split('-')[0].trim()}" alt=""> 
                                                            </div>
                                                            <div class="songNameArtist">
                                                                <div class="song">
                                                                    <p>${arrFolderSong[index-1].split(".folder/")[1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                </div>
                                                                <div class="Artist">
                                                                    <p>Album • ${arrFolderSong[index-1].split(".folder/")[1].replaceAll("%20"," ").replaceAll("spotifydown.com"," ").replaceAll("%20"," ").split('-')[0].trim().replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                </div>
                                                            </div>`

            document.querySelector('.cardBtn').addEventListener('click',()=>{
                document.querySelector('.boxMobile').innerHTML = `<div class="cardMobile">
                                                                        <div class="MobileSongImg">
                                                                            <img id="songImage" src="http://127.0.0.1:3000/song/folder/${arrFolderSong[index-1].split(".folder/")[0]+ '.folder/'}songimg/${arrFolderSong[index-1].split(".folder/")[1].replaceAll("spotifydown.com"," ").split('-')[1].trim().replace("%20",'').replaceAll('.mp3',".jpg").split('-')[0].trim()}" alt="">
                                                                        </div>
                                                                        <div class="MobileNameSong">
                                                                            <div class="ArtistSong">
                                                                                <p>${arrFolderSong[index-1].split(".folder/")[1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                            </div>
                                                                            <div class="ArtistName">
                                                                                <p>${arrFolderSong[index-1].split(".folder/")[1].replaceAll("%20"," ").replaceAll("spotifydown.com"," ").replaceAll("%20"," ").replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                            </div>
                                                                        </div>
                                                                </div>`
                function setBackgroundFromImage() {
                    const img = document.getElementById('songImage');
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    img.onload = () => {
                        canvas.width = img.width;
                        canvas.height = img.height;
                        ctx.drawImage(img, 0, 0, img.width, img.height);
                        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                        let r = 0, g = 0, b = 0, count = 0;

                        for (let i = 0; i < imageData.length; i += 4) {
                            r += imageData[i];
                            g += imageData[i + 1];
                            b += imageData[i + 2];
                            count++;
                        }
                        r = Math.floor(r / count);
                        g = Math.floor(g / count);
                        b = Math.floor(b / count);
                        const rgbaColor = `rgba(${r}, ${g}, ${b})`;
                        document.querySelector('.cardMobile').style.backgroundColor = rgbaColor;
                    };
                    img.crossOrigin = "anonymous";
                }
                setBackgroundFromImage()
            })
            
        }
    })
    document.querySelector('.voltime').getElementsByTagName('input')[0].addEventListener("change",(e)=>{
        currentSong.volume = parseInt(e.target.value) / 100
    })
    const AlbumSongs = async ()=>{
        let getfolderLink =  await getfolder();
        for (const folderLink of getfolderLink) {
            document.querySelector('.Albums-card').innerHTML  = document.querySelector('.Albums-card').innerHTML + `<div class="Albums flex">
                                                                    <div class="Albums-img">
                                                                        <div class="play">
                                                                            <button>
                                                                                <img src="logo/play.svg" alt="">
                                                                            </button>
                                                                        </div>
                                                                        <img src="http://127.0.0.1:3000/song/folder/folderimg/${folderLink.replaceAll("%20"," ").replaceAll('.folder/'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt="">
                                                                    </div>
                                                                    <div class="Albums-name">
                                                                        <p>${folderLink.replaceAll("%20", " ").replace(".folder/", "").split('-').slice(1).join('-').trim()}</p>
                                                                    </div>
                                                                    <div class="artist-name">
                                                                        <p>${folderLink.replaceAll("%20"," ").split('-')[0].trim().replaceAll('.folder/'," ").split('-')[0].trim()}</p>
                                                                    </div>
                                                                </div>`
        }
        document.querySelectorAll('.Albums').forEach(button => {
            button.addEventListener('click', async () => {
                let songCard =  document.querySelector(".songCard").getElementsByTagName('ul')[0]
                let folderSonglink  =  await getfolderSong().then(allSongs => allSongs);
                let albumDict = {};
                songCard.innerHTML = '';
                folderSonglink.forEach(songs=>{
                    let albumName = songs.split('.folder')[0].replaceAll("%20"," ").split('-').slice(1).join('-').trim();
                    if (!albumDict[albumName]) {
                        albumDict[albumName] = [];
                    }
                    albumDict[albumName].push(songs);
                })
                button.querySelectorAll('.Albums-name').forEach(p=>{
                    arrFolderSong = []
                    for (const folderSongs of albumDict[p.innerText]) {
                             songCard.innerHTML = songCard.innerHTML + `<li>
                                                                        <div class="song-btn-img">
                                                                            <img id="songimg" src="http://127.0.0.1:3000/song/folder/${folderSongs.split('/')[0] + '/'}songimg/${folderSongs.split('/')[1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim().replaceAll(' ',"%20")}.jpg" alt=""> 
                                                                        </div>
                                                                        <div class="songNameArtist">
                                                                            <div class="song">
                                                                                <p>${folderSongs.split('/')[1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                            </div>
                                                                            <div class="Artist">
                                                                                <p>Album  • ${folderSongs.split('/spotifydown.com')[1].replaceAll("%20"," ").replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                            </div>
                                                                        </div>
                                                                    </li>`

                            arrFolderSong.push(folderSongs)
                    }
                    document.querySelector(".next").removeEventListener('click',next)
                    document.querySelector(".previous").removeEventListener('click',previous)
                    document.querySelector(".next").removeAttribute("id");
                    document.querySelector(".previous").removeAttribute("id");

                    songUl.querySelectorAll('li').forEach(songName =>{
                        songName.addEventListener('click', () => {
                            const imgTag = songName.querySelector('#songimg').src
                            const artist = songName.querySelector('.Artist').innerText.trim().split(' • ')[1]
                            const imgTagParts = imgTag.split('/');
                            currentSong.src = `http://127.0.0.1:3000/song/folder/${imgTagParts[5].replaceAll(" ", "%20").replaceAll('.mp3', "")}/` + `spotifydown.com%20${artist.replaceAll(" ", "%20").concat('%20-%20').replaceAll('songimg/', '')}${imgTagParts[7].replaceAll('jpg', 'mp3')}`;
                            currentSong.play()
                            play.src = 'logo/pose.svg'
                            document.querySelector('.songInfo').innerHTML = `<div class="song-btn-img">
                                                                                <img id="songimg" src="${imgTag}" alt=""> 
                                                                            </div>
                                                                            <div class="songNameArtist">
                                                                                <div class="song">
                                                                                    <p>${imgTag.split('/')[7].replaceAll(".jpg","").replaceAll("%20"," ")}</p>
                                                                                </div>
                                                                                <div class="Artist">
                                                                                    <p>${songName.querySelector('.Artist').innerText}</p>
                                                                                </div>
                                                                            </div>`
                            document.querySelector('.cardBtn').addEventListener('click',(e)=>{
                                document.querySelector('.boxMobile').innerHTML = `<div class="cardMobile">
                                                                                        <div class="MobileSongImg">
                                                                                            <img id="songImage" src="${imgTag}" alt="">
                                                                                        </div>
                                                                                        <div class="MobileNameSong">
                                                                                            <div class="ArtistSong">
                                                                                                <p>${imgTag.split('/')[7].replaceAll(".jpg","").replaceAll("%20"," ")}</p>
                                                                                            </div>
                                                                                            <div class="ArtistName">
                                                                                                <p>${artist}</p>
                                                                                            </div>
                                                                                        </div>
                                                                                </div>`
                                function setBackgroundFromImage() {
                                    const img = document.getElementById('songImage');
                                    const canvas = document.createElement('canvas');
                                    const ctx = canvas.getContext('2d');
                                    img.onload = () => {
                                        canvas.width = img.width;
                                        canvas.height = img.height;
                                        ctx.drawImage(img, 0, 0, img.width, img.height);
                                        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                                        let r = 0, g = 0, b = 0, count = 0;
                
                                        for (let i = 0; i < imageData.length; i += 4) {
                                            r += imageData[i];
                                            g += imageData[i + 1];
                                            b += imageData[i + 2];
                                            count++;
                                        }
                                        r = Math.floor(r / count);
                                        g = Math.floor(g / count);
                                        b = Math.floor(b / count);
                                        const rgbaColor = `rgba(${r}, ${g}, ${b})`;
                                        document.querySelector('.cardMobile').style.backgroundColor = rgbaColor;
                                    };
                                    img.crossOrigin = "anonymous";
                                }
                                setBackgroundFromImage()
                            })
                            
                         })
                    })
                })
            })
        });
        
    }; 
    AlbumSongs()
}

playSong()
Media.addEventListener("change", () => {
    browseHandler(Media, Media2);
});

Media2.addEventListener("change", () => {
    browseHandler(Media, Media2);
});

document.getElementById('toggleBtn').addEventListener('click', () => {
    document.querySelector('.boxMobile').classList.toggle('btnHtde2');
});
browseHandler(Media, Media2);
