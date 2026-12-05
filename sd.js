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
        const rgbaColor = `rgba(${r}, ${g}, ${b}, 0.48)`;
        document.querySelector('.cardMobile').style.backgroundColor = rgbaColor;
    };
    img.crossOrigin = "anonymous";
}
document.addEventListener('click',()=>{
    document.querySelector('.boxMobile').innerHTML = `<div class="cardMobile">
                                                            <div class="MobileSongImg">
                                                                <img id="songImage" src="https://i.scdn.co/image/ab67616d00001e02aad3f4b601ae8763b3fc4e88" alt="">
                                                            </div>
                                                            <div class="MobileNameSong">
                                                                <div class="ArtistSong">
                                                                    <p>${songs.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-').slice(1).join('-').trim()}</p>
                                                                </div>
                                                                <div class="ArtistName">
                                                                    <p>${songs.replaceAll("%20"," ").replaceAll('.mp3'," ").split('-')[0].trim()}</p>
                                                                </div>
                                                            </div>
                                                       </div>`
})