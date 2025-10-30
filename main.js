(function () {
  const card = document.getElementById("card");
  const stage = card.parentElement; // .stage


  const MAX_ROT = 14;
  const MAX_TRANSLATE = 18; 

  function handleMove(e) {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX ?? (e.touches && e.touches[0].clientX)) - rect.left; 
    const y = (e.clientY ?? (e.touches && e.touches[0].clientY)) - rect.top; 

    const cx = rect.width / 2;
    const cy = rect.height / 2;

    const dx = (x - cx) / cx; // -1 .. 1
    const dy = (y - cy) / cy; // -1 .. 1

    const rotY = dx * MAX_ROT * -1; // rotateY opposite to mouse x
    const rotX = dy * MAX_ROT; // rotateX

    card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`;
    card.classList.remove("idle");


    const avatar = document.getElementById("avatar");
    avatar.style.transform = `translateZ(${MAX_TRANSLATE}px) rotateZ(-6deg) translateX(${
      dx * 8
    }px) translateY(${dy * 8}px)`;


    const shadowY = Math.min(30, Math.abs(dy) * 30 + 10);
    card.style.boxShadow = `0 ${shadowY}px ${
      40 + Math.abs(dx) * 10
    }px rgba(2,6,23,0.6)`;
  }

  function handleLeave() {
    card.classList.add("idle");
    card.style.transform = `rotateX(0deg) rotateY(0deg) translateZ(0)`;
    card.style.boxShadow = `0 20px 40px rgba(2,6,23,0.6)`;
    document.getElementById(
      "avatar"
    ).style.transform = `translateZ(60px) rotateZ(-6deg)`;
  }


  stage.addEventListener("mousemove", handleMove);
  stage.addEventListener("touchmove", handleMove, { passive: true });
  stage.addEventListener("mouseleave", handleLeave);
  stage.addEventListener("touchend", handleLeave);


  let kx = 0,
    ky = 0;
  window.addEventListener("keydown", (ev) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(ev.key)) {
      if (ev.key === "ArrowLeft") kx = Math.max(-1, kx - 0.2);
      if (ev.key === "ArrowRight") kx = Math.min(1, kx + 0.2);
      if (ev.key === "ArrowUp") ky = Math.max(-1, ky - 0.2);
      if (ev.key === "ArrowDown") ky = Math.min(1, ky + 0.2);
      const rotY = kx * MAX_ROT * -1;
      const rotX = ky * MAX_ROT;
      card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }
  });


  window.addEventListener("keyup", (ev) => {
    if (ev.key.startsWith("Arrow")) {
      kx = 0;
      ky = 0;
      handleLeave();
    }
  });
})();
