let credits = 100;

function scrollToCreate() {

  document
    .getElementById("create")
    .scrollIntoView({
      behavior: "smooth"
    });

}


function generate() {

  const prompt =
    document
      .getElementById("prompt")
      .value
      .trim();

  const type =
    document
      .getElementById("type")
      .value;

  const ratio =
    document
      .getElementById("ratio")
      .value;

  const loading =
    document
      .getElementById("loading");

  const result =
    document
      .getElementById("result");


  if (!prompt) {

    alert(
      "Please enter your idea first."
    );

    return;
  }


  if (credits <= 0) {

    alert(
      "You don't have enough credits."
    );

    return;
  }


  loading.style.display = "block";

  result.style.display = "none";


  /*
    DEMO ONLY

    This is where your real backend
    API request will eventually go.

    Example:

    fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: prompt,
        type: type,
        ratio: ratio
      })
    })
  */


  setTimeout(() => {

    credits--;

    document
      .getElementById("credits")
      .textContent = credits;


    loading.style.display = "none";

    result.style.display = "block";

    result.innerHTML = `
      <strong>✨ Request created!</strong>
      <br><br>
      Type: ${type}
      <br>
      Ratio: ${ratio}
      <br>
      <br>
      <small>
      This prototype is ready for connection
      to a real AI generation API.
      </small>
    `;


    saveProject(prompt, type);

  }, 1200);

}


function saveProject(prompt, type) {

  const list =
    document
      .getElementById("projectList");

  const project =
    document.createElement("div");

  project.style.background = "white";

  project.style.padding = "18px";

  project.style.marginTop = "12px";

  project.style.borderRadius = "14px";

  project.style.border =
    "1px solid #e5e5ed";


  project.innerHTML = `
    <strong>${type}</strong>
    <p>${prompt}</p>
  `;


  const empty =
    list.querySelector(".empty");

  if (empty) {
    empty.remove();
  }

  list.prepend(project);

}
