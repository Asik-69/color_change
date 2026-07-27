const butt = document.querySelectorAll('.box')

const body = document.querySelector("body")

butt.forEach(function (asik) {

    asik.addEventListener('click', function (color) {

        if (color.target.id === 'box1') {
            body.style.backgroundColor = 'red'
        }
        if (color.target.id === 'box2') {
            body.style.backgroundColor = 'green'
        }
        if (color.target.id === 'box3') {
            body.style.backgroundColor = 'blue'
        }
        if (color.target.id === 'box4') {
            body.style.backgroundColor = 'yellow'
        }
        if (color.target.id === 'box5') {
            body.style.backgroundColor = 'purple'
        }

    })


})