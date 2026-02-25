let interviewList = [];
let rejectedList = [];
let currentStatus = 'all-filter-btn'

let totalCount = document.getElementById('totalCount');
let interviewCount = document.getElementById('interviewCount');
let rejectedCount = document.getElementById('rejectedCount');
let tabCount = document.getElementById('tabCount');

const allFilterBtn = document.getElementById('all-filter-btn')
const interviewFilterBtn = document.getElementById('interview-filter-btn')
const rejectedFilterBtn = document.getElementById('rejected-filter-btn')

const allCardSection = document.getElementById('allcards');
const mainContainer = document.querySelector('main')
const filterSection = document.getElementById('filtered-section')

function calculateCount() {
    totalCount.innerText = allCardSection.children.length;
    interviewCount.innerText = interviewList.length
    rejectedCount.innerText = rejectedList.length
}
calculateCount()
updateEmptyState();

function toggleStyle(id) {

  currentStatus = id;

  if(id === "all-filter-btn"){
      allCardSection.classList.remove('hidden');
      filterSection.classList.add('hidden');
      tabCount.innerText = allCardSection.children.length;
  } 
  else if(id === "interview-filter-btn"){
      allCardSection.classList.add('hidden');
      filterSection.classList.remove('hidden');
      renderInterview();
      tabCount.innerText = interviewList.length;
  } 
  else if(id === "rejected-filter-btn"){
      allCardSection.classList.add('hidden');
      filterSection.classList.remove('hidden');
      renderRejected();
      tabCount.innerText = rejectedList.length;
  }
  updateEmptyState();
}

// function toggleStyle(id) {
//     allFilterBtn.classList.add('bg-white', 'text-[#64748B]')
//     interviewFilterBtn.classList.add('bg-white', 'text-[#64748B]')
//     rejectedFilterBtn.classList.add('bg-white', 'text-[#64748B]')

//     allFilterBtn.classList.remove('bg-black', 'text-white')
//     interviewFilterBtn.classList.remove('bg-black', 'text-white')
//     rejectedFilterBtn.classList.remove('bg-black', 'text-white')

// const selected = document.getElementById(id)
//     currentStatus = id
//     console.log(currentStatus);

// selected.classList.remove('bg-white', 'text-[#64748B]')
// selected.classList.add('bg-[#3B82F6]', 'text-white')

//   if(id == 'interview-filter-btn'){
//      allCardSection.classList.add('hidden');
//      filterSection.classList.remove('hidden')
//      renderInterview();
//  } else if (id == 'all-filter-btn'){
//      allCardSection.classList.remove('hidden');
//      filterSection.classList.add('hidden')
//  } else if (id == 'rejected-filter-btn') {
//      allCardSection.classList.add('hidden');
//      filterSection.classList.remove('hidden')
//      renderRejected()
//     }
// updateEmptyState();
// }

mainContainer.addEventListener('click', function (event) {
  // console.log(event.target.parentNode.parentNode);
  // console.log(event.target.classList.contains('interview-btn'));
  if (event.target.classList.contains('interview-btn')){
    const parenNode = event.target.parentNode.parentNode;

    const cardh2 = parenNode.querySelector('.card-h2').innerText
    const cardp1 = parenNode.querySelector('.card-p1').innerText
    const cardp2 = parenNode.querySelector('.card-p2').innerText
    const status = parenNode.querySelector('.status').innerText
    const cardp3 = parenNode.querySelector('.card-p3').innerText

 parenNode.querySelector('.status').innerText = 'INTERVIEW'

  const cardInfo = {
    cardh2,
    cardp1,
    cardp2,
    status: 'INTERVIEW',
    cardp3
  }
  
 const cardExist = interviewList.find(item => item.cardh2 == cardInfo.cardh2)
  // parenNode.querySelector('.status').innerText = 'INTERVIEW'
   if (!cardExist) {
     interviewList.push(cardInfo)
   }
   rejectedList = rejectedList.filter(item => item.cardh2 != cardInfo.cardh2)
   if (currentStatus == 'rejected-filter-btn') {
            renderRejected()
        }

         calculateCount()
         updateEmptyState();
  //  renderinterview()
   } else if (event.target.classList.contains('rejected-btn')) {
        const parenNode = event.target.parentNode.parentNode;

        const cardh2 = parenNode.querySelector('.card-h2').innerText
        const cardp1 = parenNode.querySelector('.card-p1').innerText
        const cardp2 = parenNode.querySelector('.card-p2').innerText
        const status = parenNode.querySelector('.status').innerText
        const cardp3 = parenNode.querySelector('.card-p3').innerText

        parenNode.querySelector('.status').innerText = 'REJECTED'

        const cardInfo = {
            cardh2,
            cardp1,
            cardp2,
            status: 'REJECTED',
            cardp3
        }

        const cardh2Exist = rejectedList.find(item => item.cardh2 == cardInfo.cardh2)

        if (!cardh2Exist) {
            rejectedList.push(cardInfo)
        }

        interviewList = interviewList.filter(item => item.cardh2 != cardInfo.cardh2)
        
        if (currentStatus == "interview-filter-btn") {
            renderInterview();
        }
        calculateCount()
        updateEmptyState();
    }

else if (event.target.classList.contains('delete-btn')) {

    const parentCard = event.target.parentNode.parentNode;

    const cardTitle = parentCard.querySelector('.card-h2').innerText;

    interviewList = interviewList.filter(item => item.cardh2 !== cardTitle);

    rejectedList = rejectedList.filter(item => item.cardh2 !== cardTitle);

    parentCard.remove();

    calculateCount();
    updateEmptyState();
  
    if (currentStatus === 'interview-filter-btn') {
        renderInterview();
    }

    if (currentStatus === 'rejected-filter-btn') {
        renderRejected();
    }
}
 })

function renderInterview() {
   filterSection.innerHTML = ''

  for(let interview of interviewList){
    console.log(interview);
  let div = document.createElement('div');
    div.className = 'flex justify-between bg-white p-6 rounded-lg mb-5'
    div.innerHTML = `
      <div>
        <h2 class="card-h2 text-[18px] font-semibold text-[#002C5C]">${interview.cardh2}</h2>
        <p class="card-p1 text-[#64748B]">React Native Developer</p>
        <p class="card-p2 my-5 text-[#64748B]">Remote• Full-time • $130,000 - $175,000</p>
        <button class="status bg-[#EEF4FF] px-3 py-2 rounded text-[#002C5C] border border-gray-500 text-sm">${interview.status}</button>
        <p class="card-p3 mb-5 text-[#323B49] mt-3">Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.</p>
        <div class="flex gap-4">
          <button class="interview-btn bg-white text-[#10B981]  border border-[#10B981] font-semibold px-3 py-2 rounded text-sm">INTERVIEW</button>
          <button class="rejected-btn bg-white text-[#EF4444] border border-[#EF4444] font-semibold px-3 py-1 rounded text-sm">RRJECTED</button>
        </div>
      </div>
      <div>
        <button class="delete-btn bg-white px-3 py-2 rounded text-gray-500 border border-gray-500 text-sm">DELETE</button>
      </div>
    `
    filterSection.appendChild(div)
  }
}

function renderRejected() {
    
    filterSection.innerHTML = ''
    for (let rejected of rejectedList) {

        let div = document.createElement('div');
        div.className = 'flex justify-between bg-white p-6 rounded-lg mb-5'
        div.innerHTML = `
         <div>
        <h2 class="card-h2 text-[18px] font-semibold text-[#002C5C]">${rejected.cardh2}</h2>
        <p class="card-p1 text-[#64748B]">React Native Developer</p>
        <p class="card-p2 my-5 text-[#64748B]">Remote• Full-time • $130,000 - $175,000</p>
        <button class="status bg-[#EEF4FF] px-3 py-2 rounded text-[#002C5C] border border-gray-500 text-sm">${rejected.status}</button>
        <p class="card-p3 mb-5 text-[#323B49] mt-3">Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.</p>
        <div class="flex gap-4">
          <button class="interview-btn bg-white text-[#10B981]  border border-[#10B981] font-semibold px-3 py-2 rounded text-sm">INTERVIEW</button>
          <button class="rejected-btn bg-white text-[#EF4444] border border-[#EF4444] font-semibold px-3 py-1 rounded text-sm">RRJECTED</button>
        </div>
      </div>
      <div>
        <button class="delete-btn bg-white px-3 py-2 rounded text-gray-500 border border-gray-500 text-sm">DELETE</button>
      </div>
        `
        filterSection.appendChild(div)
    }
}

// function updateEmptyState() {
//   const emptyState = document.getElementById("emptyState");

//   if (
//     currentStatus === 'all-filter-btn' && allCardSection.children.length === 0 ||
//     currentStatus === 'interview-filter-btn' && interviewList.length === 0 ||
//     currentStatus === 'rejected-filter-btn' && rejectedList.length === 0
//   ) {
//     emptyState.classList.remove("hidden"); 
//   } else {
//     emptyState.classList.add("hidden"); 
//   }
// }


function updateEmptyState() {
  const emptyState = document.getElementById("emptyState");

  if (
    (currentStatus === 'all-filter-btn' && allCardSection.children.length === 0) ||
    (currentStatus === 'interview-filter-btn' && interviewList.length === 0) ||
    (currentStatus === 'rejected-filter-btn' && rejectedList.length === 0)
  ) {
    emptyState.classList.remove("hidden"); 
  } else {
    emptyState.classList.add("hidden"); 
  }
}


