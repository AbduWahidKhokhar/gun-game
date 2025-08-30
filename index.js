var bulletSpeed = 5;
var bulletFire = false;
var bulletLeft = 0;
var timer;

var positionx = [0, -54, -132];
var zombies = document.querySelectorAll('.zombie');


document.onkeydown = function (e) {
    if (e.key === "f") {
        bulletFire = true;
        bulletLeft = 150;
        document.querySelector(".bullet").style.left = bulletLeft + "px";
        document.querySelector(".bullet").style.display = "block";
        

        new Audio("./crash.mp3").play();

        timer = setInterval(function () {
            if (bulletFire) {
                bulletLeft += bulletSpeed;

                if (bulletLeft > 1600) {
                    resetBullet();
                    return;
                }

                document.querySelector(".bullet").style.left = bulletLeft + "px";
                fire(); 
            }
        }, 1);
    }
};


let i = 0;

setInterval(function() {
    if (i < positionx.length) {
        document.querySelector('.zombie').style.backgroundPositionX=positionx[i]+"px"
    }
    if (i > positionx.length) {
        i=-1;
    }
    
    i++
}, 1000)

function fire() {
    const bullet = document.querySelector('.bullet').getBoundingClientRect();
    

    zombies.forEach(function (zombie) {
        

        const zombieBox = zombie.getBoundingClientRect();

        if (
            bullet.left < zombieBox.right &&
            bullet.right > zombieBox.left &&
            bullet.top < zombieBox.bottom &&
            bullet.bottom > zombieBox.top
        ) {
            clearInterval(timer);

            setTimeout(() => {
                zombie.remove();
                zombies = document.querySelectorAll('.zombie'); 

                
                if (zombies.length === 0) {
                    showWinMessage();
                }
            }, 1);

            resetBullet();
        }
    });
}



function resetBullet() {
    bulletLeft = 120;
    document.querySelector('.bullet').style.left = bulletLeft + 'px';
    document.querySelector('.bullet').style.display = 'none';
    bulletFire = false;
}
function showWinMessage() {
    document.querySelector('.win-message').style.display = 'block';
}

