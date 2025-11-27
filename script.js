// onended- аудио буткондо бир функсияны аткарат
// sound.volume =  - ундун регулировкасы



// let audio = new Audio('./Rob Stone - Chill Bill.mp3')

// let btnP = document.getElementById('btnP')

// btnP.addEventListener('dblclick', function(){
//     audio.play()
// })

// btnP.addEventListener('click', function(){
//     audio.pause()
// })


// let sound = new Audio('./1.mp3')
// let inp = document.getElementById('inp')

// inp.addEventListener('input', function(){
//     sound.play()
// })

let audio1 = new Audio('Leslie Parrish - Killing My Love.mp3')
let name1 = 'Leslie Parrish - Killing My Love.mp3'
let play1 = document.getElementById('bPlay1')
let bstop1 = document.getElementById('bStop1')

// console.log(audio)
text1.innerHTML = name1


play1.addEventListener('click', function(){
    audio1.play()
})

bstop1.addEventListener('click', function(){
    audio1.pause()
})



let audio2 = new Audio('Rob Stone - Chill Bill.mp3')
let name2 = 'Rob Stone - Chill Bill.mp3'
let play2 = document.getElementById('bPlay2')
let bstop2 = document.getElementById('bStop2')

// console.log(audio2)
text2.innerHTML = name2


play2.addEventListener('click', function(){
    audio2.play()
})

bstop2.addEventListener('click', function(){
    audio2.pause()
})









let audio3 = new Audio('Arctic Monkeys - i wanna be yours (speed up).mp3')
let name3 = 'Arctic Monkeys - i wanna be yours (speed up).mp3'
let play3 = document.getElementById('bPlay3')
let bstop3 = document.getElementById('bStop3')

// console.log(audio)
text3.innerHTML = name3


play3.addEventListener('click', function(){
    audio3.play()
})

bstop3.addEventListener('click', function(){
    audio3.pause()
})