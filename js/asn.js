
const allPl = (p) => {
    fetch('https://openapi.programming-hero.com/api/plants')
        .then((j) => j.json())
        .then((d) => disPl(d.plants))
}
const disPl = (id) => {
    const allPlCon = document.getElementById('allPlCon');
    allPlCon.innerHTML = "";
    for (let pl of id) {
        const disPlan = document.createElement('div');
        disPlan.innerHTML = `
        <div class="bg-gray-100 h-[480px]">
                     <div class="">
                        <img class=" h-48 object-cover w-full" src="${pl.image}" alt="">
                     </div>
                     <div class="p-3">
                     <h3 class="font-semibold text-xl mb-3">${pl.name}</h3>
                     <p class="text-[14px]">${pl.description}</p>

                     <div class="flex justify-between py-4 font-semibold">
                        <h3 class="bg-[#F0FDF4] text-[#15803D] py-1 px-3 rounded-full">${pl.category}</h3>
                        <h3 class="font-semibold">৳ <span>${pl.price}</span></h3>
                     </div>

                     <div class="bg-[#15803D] w-full p-2 rounded-full text-white text-center">
                        <h3>Add to Cart</h3>
                     </div>
                     </div>
                </div>
    `;
        allPlCon.appendChild(disPlan);
    }
}

const loadCategories = (id) => {
    fetch("https://openapi.programming-hero.com/api/categories")
        .then((j) => j.json())
        .then((d) => {

            displCate (d.categories)
        })
}
const displCate = (ca) => {

    for (let cat of ca) {
        const catBtn = document.createElement('div');
        catBtn.innerHTML = `
        <button onclick="catBtnContainer(${cat.id})" class="btn btn-soft catBtn text-black hover:text-white btn-success z-0 md:justify-start">${cat.category_name}</button>
        `

        categoConta.appendChild(catBtn);
    }

}
const catBtnContainer = (id) => {
    const url = `https://openapi.programming-hero.com/api/category/${id}`;
    fetch(url)
    .then((j) => j.json())
    .then((d) => catDisFil(d.plants))
}
const catDisFil = (id) => {
    const allPlCon = document.getElementById('allPlCon');
    allPlCon.innerHTML = "";

    id.forEach((dta) => {
        const catFilIt = document.createElement("div");
        catFilIt.innerHTML = `
        <div class="bg-gray-300 max-h-[420px] rounded-xl shadow-lg">
                     <div class="">
                        <img class="rounded-t-xl h-48 object-cover w-full" src="${dta.image}" alt="">
                     </div>
                     <div class="p-3">
                     <h3 onclick="showModal(${dta.id})" class="font-semibold text-xl mb-3">${dta.name}</h3>
                     <p class="text-[14px] line-clamp-2">${dta.description}</p>

                     <div class="flex justify-between py-4 font-semibold">
                        <h3 class="bg-[#F0FDF4] text-[#15803D] py-1 px-3 rounded-full">${dta.category}</h3>
                        <h3 class="font-semibold">৳ <span>${dta.price}</span></h3>
                     </div>
                    
                     <div class="bg-[#15803D] btn w-full p-2 rounded-full text-white text-center">
                        <h3>Add to Cart</h3>
                     </div>
                     
                     </div>
                </div>
        `

        allPlCon.appendChild(catFilIt);
    })
}

loadCategories();
allPl();