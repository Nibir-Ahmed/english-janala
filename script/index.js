const Loadlessons=()=>
{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then(json=>displaylessons(json.data));
};
const removeactive=()=>
{
    const lessonbuttons = document.querySelectorAll(".lesson-btn");
    lessonbuttons.forEach(btn=>btn.classList.remove("active"));
};
const Loadlevelword=(id)=>
{
    const url=`https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then(res=>res.json())
    .then(data=>
    {
        removeactive();
        const clickbtn = document.getElementById(`lesson-btn-${id}`);
        clickbtn.classList.add("active"); 
        displayword(data.data)
    }
    ); 

};
const loadworddetails =async(id)=>
{
    const url=`https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displaywordDetails(details.data);
     
};
const displaywordDetails = (word)=>
{
    const detailsBox=document.getElementById("details-container");
    detailsBox.innerHTML=`
    <div class="font-bangla">
          <h2 class="text-2xl font-bold">${word.word}(<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})
          </h2>
        </div>
        <div class="font-bangla">
          <h2 class="text-2xl font-bold ">Meaning
          </h2>
          <p>${word.meaning}</p>
        </div>
        <div class="font-bangla">
          <h2 class="text-2xl font-bold ">Example</h2>
          <p>${word.sentence}</p>
        </div>
        <div class="font-bangla">
          <h2 class="text-2xl font-bold ">Synonym</h2>
          <span class="btn">syn1</span>
          <span class="btn">syn2</span>
          <span class="btn">syn3</span>
        </div>
    `;
    // console.log(detailsBox);
    document.getElementById("word_modal").showModal();
};
const displayword=(words)=>
{
    const Wordcontainer=document.getElementById("word-container");
    Wordcontainer.innerHTML="";
    if(words.length ===0)
    {
        Wordcontainer.innerHTML=`
        <div class="text-center col-span-full space-y-4 font-bangla">
            <img class="mx-auto" src="./assets/alert-error.png"/>
            <p class="text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="text-5xl">নেক্সট Lesson এ যান</h2>
        </div>
        `;
        return;
    }
    for (const word of words)
    {
        const worddiv=document.createElement("div");
        worddiv.innerHTML=`
            <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
            <h2 class="font-bold text-2xl ">${word.word}</h2>
            <p class="font-semibold">Meaning /Pronunciation</p>
            <div class="text-2xl font-semibold font-bangla">"${word.meaning}/${word.pronunciation}"</div>
            <div class="flex justify-between items-center">
                <button onclick="loadworddetails(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF30]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF30]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `;
        Wordcontainer.append(worddiv);

    }
};

const displaylessons=(lessons)=>
{
    const levelcontainer = document.getElementById("level-container");
    levelcontainer.innerHTML = "";
    for(let lesson of lessons)
    {
        const btndiv = document.createElement("div");
        btndiv.innerHTML=`
                <button id="lesson-btn-${lesson.level_no}"
                 onclick="Loadlevelword(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
                 <i class="fa-solid fa-book-open"></i>lesson - ${lesson.level_no}
                </button>
        `;
        levelcontainer.append(btndiv);
    }
};
Loadlessons();