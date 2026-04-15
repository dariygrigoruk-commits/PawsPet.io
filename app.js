let main = document.querySelector("main")
let btns = document.querySelectorAll(".category_item")

btns.forEach((item, index) => {
    item.addEventListener('click', () => {
        for (let i = 0; i < btns.length; i++) {
            if (btns[i].classList.contains('category_item_active')) {
                btns[i].classList.remove("category_item_active")
                item.classList.add('category_item_active')
            }
        }



        if (index == 0) {

            main.style.opacity = '0'




            setTimeout(() => {
                main.innerHTML = ""

                main.innerHTML = all
                active_heart()
                main.style.opacity = '1'
            }, 500)
        }

        else if (index == 1) {


            main.style.opacity = '0'

            setTimeout(() => {
                main.innerHTML = ""

                main.innerHTML = cats
                active_heart()
                main.style.opacity = '1'
            }, 500)
        }

        else if (index == 2) {


            main.style.opacity = '0'

            setTimeout(() => {
                main.innerHTML = ""

                main.innerHTML = parrots
                active_heart()
                main.style.opacity = '1'
            }, 500)
        }

        else if (index == 3) {


            main.style.opacity = '0'

            setTimeout(() => {
                main.innerHTML = ""

                main.innerHTML = dogs
                active_heart()
                main.style.opacity = '1'
            }, 500)
        }


    })
})




let active_heart = () => {
    let heart = document.querySelectorAll(".content_right img")

    heart.forEach(item => {
        item.addEventListener("click", () => {
            item.src = "img/heart_full.png"
        })
    })
}


active_heart()