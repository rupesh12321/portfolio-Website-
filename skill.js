document.addEventListener("DOMContentLoaded", () => {
  const skills = document.querySelectorAll(".outer");

  skills.forEach(skill => {
    const percent = skill.getAttribute("data-percent");
    const percentText = skill.querySelector(".percent");

    let current = 0;
    const speed = 20; // animation speed

    const progress = setInterval(() => {
      if (current >= percent) {
        clearInterval(progress);
      } else {
        current++;
        percentText.textContent = current + "%";
        skill.style.background = `conic-gradient(var(--clr) ${current * 3.6}deg, #ddd ${current * 3.6}deg)`;
      }
    }, speed);
  });
});

