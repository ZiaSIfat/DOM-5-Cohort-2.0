let body = document.body
let A = document.getElementById('keyA')
let B = document.getElementById('keyB')
let C = document.getElementById('keyC')
let D = document.getElementById('keyD')
let E = document.getElementById('keyE')
let F = document.getElementById('keyF')
let G = document.getElementById('keyG')

let aud1 = new Audio('./audios/key01.mp3')

body.addEventListener('keydown',(dets)=>{
    if(dets.code === 'KeyA'){
        A.classList.add('active')
        new Audio('./audios/key01.mp3').play()
    }
    if(dets.code === 'KeyB'){
        B.classList.add('active')
        new Audio('./audios/key02.mp3').play()
    }
    if(dets.code === 'KeyC'){
        C.classList.add('active')
        new Audio('./audios/key03.mp3').play()
    }
    if(dets.code === 'KeyD'){
        D.classList.add('active')
        new Audio('./audios/key04.mp3').play()
    }
    if(dets.code === 'KeyE'){
        E.classList.add('active')
        new Audio('./audios/key05.mp3').play()
    }
    if(dets.code === 'KeyF'){
        F.classList.add('active')
        new Audio('./audios/key06.mp3').play()
    }
    if(dets.code === 'KeyG'){
        G.classList.add('active')
        new Audio('./audios/key07.mp3').play()
    }
})

body.addEventListener('keyup',(dets)=>{
    if(dets.code === 'KeyA'){
        A.classList.remove('active')
    }
    if(dets.code === 'KeyB'){
        B.classList.remove('active')
    }
    if(dets.code === 'KeyC'){
        C.classList.remove('active')
    }
    if(dets.code === 'KeyD'){
        D.classList.remove('active')
    }
    if(dets.code === 'KeyE'){
        E.classList.remove('active')
    }
    if(dets.code === 'KeyF'){
        F.classList.remove('active')
    }
    if(dets.code === 'KeyG'){
        G.classList.remove('active')
    }
})

