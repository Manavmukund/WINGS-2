// ===================== Quick Access Section =====================

const quickAccessData = [
  {
    title: "End User",
    description: "Interface for Optus employee to resolve issues leveraging AI.",
    img: "../assets/quick1.jpg"
  },
  {
    title: "Transition",
    description: "Interface for Optus employee to resolve issues leveraging AI.",
    img: "../assets/quick1.jpg"
  },
  {
    title: "Support Engineer",
    description: "Interface for Optus employee to resolve issues leveraging AI.",
    img: "../assets/quick1.jpg"
  },
  {
    title: "Business Process Observ...",
    description: "Interface for Optus employee to resolve issues leveraging AI.",
    img: "../assets/quick1.jpg"
  },
  {
    title: "Security Insights",
    description: "Interface for Optus employee to resolve issues leveraging AI.",
    img: "../assets/quick1.jpg"
  },
  {
    title: "Operations Insights",
    description: "Interface for Optus employee to resolve issues leveraging AI.",
    img: "../assets/quick1.jpg"
  }
];

// Toggle Button Logic
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");

function setActive(activeBtn, inactiveBtn) {
  activeBtn.style.background = "rgba(4, 162, 173, 1)";
  activeBtn.style.border = "none";
  inactiveBtn.style.border = "1px solid white";
  inactiveBtn.style.background = "none";
}

btn1.addEventListener("click", () => setActive(btn1, btn2));
btn2.addEventListener("click", () => setActive(btn2, btn1));

// Render Quick Access Cards
const quickAccessContainer = document.getElementById("quick-access-card-wrapper");

quickAccessData.forEach(card => {
  const cardDiv = document.createElement("div");
  cardDiv.classList.add("quick-access-card");

  cardDiv.innerHTML = `
    <img src="${card.img}" alt="${card.title}" />
    <h1>${card.title}</h1>
    <p>${card.description}</p>
    <div class="explore-btn">
      <button onclick="goToSecondPage()">Explore</button>
      <img src="../assets/arrow.png" alt="arrow" />
    </div>
  `;

  quickAccessContainer.appendChild(cardDiv);
});

// ===================== Waste Data Section =====================

const wastData = [
  {
    image: "../assets/image.jpg",
    subject: "Azure Marketplace",
    description: "A Microsoft platform to discover, try, and deploy cloud software and...",
    category: "EnterprisePlatformOps"
  },
  {
    image: "../assets/image.jpg",
    subject: "Vayusphere",
    description: "Real-time enterprise communication solutions including chatbots...",
    category: "BusinessThirdParty"
  },
  {
    image: "../assets/image.jpg",
    subject: "Actionable Analytics",
    description: "Map the Unknown. Master the Transition.",
    category: "RiskComplianceOps"
  },
  {
    image: "../assets/image.jpg",
    subject: "Application Automation Center (AAC)",
    description: "General purpose automation & orchestration tool",
    category: "FullStackOps"
  },
  {
    image: "../assets/image.jpg",
    subject: "Pre-read",
    description: "Smart Summaries. Seamless Transitions",
    category: "BusinessThirdParty"
  },
  {
    image: "../assets/image.jpg",
    subject: "Propel - AMS",
    description: "From Scripts to Execution, Automate Smarter with Propel AMS",
    category: "InfraOps"
  }
  // ⚠️ You can continue adding the rest of your data here, no need to repeat identical ones twice
];

const container = document.querySelector(".run-frame-parent");

// Function to render cards with optional filtering
function renderCard(filter = "all") {
  // Clear previous cards
  container.innerHTML = "";

  // Render new cards
  wastData.forEach(item => {
    if (filter === "all" || item.category === filter) {
      const card = document.createElement("div");
      card.className = "image-3-parent run-frame active";
      card.dataset.category = item.category;

      card.innerHTML = `
        <img src="${item.image}" alt="${item.subject}">
        <div class="run-frame-wrapper">
          <div class="frame-parent3">
            <div class="user-workspace-parent">
              <div class="user-workspace-container">
                <b class="user-workspace">${item.subject}</b>
              </div>
              <div class="interface-for-optus-container">
                <p class="interface-for-optus">${item.description}</p>
              </div>
            </div>
            <div class="primary-btn-optus">
              <b class="explore">Explore</b>
              <img class="primary-btn-optus-child" src="../assets/arrow.png" alt="arrow">
            </div>
          </div>
        </div>
      `;

      container.appendChild(card);

      // Add event listener to Explore button
      const exploreBtn = card.querySelector(".primary-btn-optus");
      exploreBtn.addEventListener("click", goToSecondPage);

    }
  });
}

/*=====================================*/

// const buttons =document.querySelectorAll(".frbtn");
// const contents = document.querySelectorAll(".tab-content");

// buttons.forEach(button=>{
//     button.addEventListener("click", ()=>{
//         buttons.forEach(btn=>btn.classList.remove("active"));
//          contents.forEach(content=>content.classList.remove("active","fade-in"));

//          button.classList.add("active");
//          const target = button.getAttribute("data-content");
//          document.getElementById(target).classList.add("active","fade-in");

//     });
// });

// const caseCards =[
//     {image:"./pdf.png",title:"Case Study 1"},
//        {image:"./pdf.png",title:"Case Study 2"},
//           {image:"./ppt.png",title:"Case Study 3"},
//              {image:"./ppt.png",title:"Case Study 4"},
//                 {image:"./ppt.png",title:"Case Study 5"},
//                    {image:"./ppt.png",title:"Case Study 6"},
//                     {image:"./ppt.png",title:"Case Study 7"},
//                      {image:"./word.png",title:"Case Study 8"},
//                       {image:"./ppt.png",title:"Case Study 9"},
//                        {image:"./ppt.png",title:"Case Study 10"},
// ]
// const caseStudyContainer = document.querySelector(".case-studies-container");
// caseCards.forEach(item=>{
// const caseCard = document.createElement("div");
// caseCard.classList.add("case-card-wrapper");

// const img = document.createElement("img");
// img.src=item.image;
// img.alt=item.title;
// img.classList.add("case-image");

// const text = document.createElement("p");
// text.classList.add("card-text");
// text.textContent = item.title;

// caseCard.appendChild(img);
// caseCard.appendChild(text);

// caseStudyContainer.appendChild(caseCard);

// });


// const demos =[
//     {
//         video:"",
// title:"AI-Driven Design: A New Era for Creativity",
// description:"Streamlining Workflows with Automation"
//     },
//     {
//         video:"",
// title:"Collaborative Tools: Enhancing Teamwork and Communication",
// description:"Breaking Down Silos for Better Productivity"
//     },
//     {
//         video:"",
// title:"User-Centric Interfaces: Prioritizing User Experience",
// description:"Designing for Accessibility and Inclusivity"
//     },
//     {
//         video:"",
// title:"Typography Trends: The Power of Text in Design",
// description:"Exploring Fonts and Their Impact on Branding"
//     },
//     {
//         video:"",
// title:"Sustainable Design: Eco-Friendly Practices",
// description:"Integrating Sustainability into Product Development"
//     },
//     {
//         video:"",
// title:"Motion Design: Adding Life to Interfaces",
// description:"Utilizing Animation for Enhanced User Engagement"
//     },
//     {
//         video:"",
// title:"Augmented Reality: The Future of Interactive Design",
// description:"Creating Immersive Experiences through AR"
//     },
//     {
//         video:"",
// title:"Branding Strategies: Building a Strong Identity",
// description:"Aligning Design with Brand Values and Vision"
//     }
// ];

// const demoContainer= document.querySelector(".demo-cards-container");

// demos.forEach(card=>{
//     const demoCard=document.createElement("div");
// demoCard.classList.add("demo-card");

// const videoDiv = document.createElement("div");
// videoDiv.classList.add("demo-video-container");

// const contentDiv = document.createElement("div");
// contentDiv.classList.add("demo-card-content-container");

// const demoTitle = document.createElement("h3");
// demoTitle.textContent=card.title;

// const demoDes =document.createElement("p");
// demoDes.textContent=card.description;
 
// contentDiv.appendChild(demoTitle);
// contentDiv.appendChild(demoDes);

// demoCard.appendChild(videoDiv);
// demoCard.appendChild(contentDiv);

// demoContainer.appendChild(demoCard);
// });


// ===================== Navigation Function =====================

function goToSecondPage() {
  window.location.href = "./Pages2/Pages2/secondScreen.html";
  console.log("Explore button clicked! Navigating to the second page...");
}
function goToFirstPage(){
  window.location.href ="./pages/firstScreen.html";
  console.log("Back button clicked! Navigating to the first page...");
}




// ===================== Filter Button Logic =====================

const filterButtons = document.querySelectorAll(".run-filter-button, .filter-button");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedFilter = button.getAttribute("data-filter");

    // Reset all buttons
    filterButtons.forEach(btn => {
      btn.classList.remove("filter-button");
      btn.classList.add("run-filter-button");
    });

    // Highlight the active button
    button.classList.remove("run-filter-button");
    button.classList.add("filter-button");

    // Render filtered cards
    renderCard(selectedFilter);
  });
});

// Initial render
renderCard();
