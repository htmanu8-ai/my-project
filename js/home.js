/* ============================================================
   HOME.JS — Typewriter effect for hero roles
   ============================================================ */

const roles = [
  'Web Developer',
  'UI/UX Designer',
  'Problem Solver',
  'Creative Thinker',
  'Tech Enthusiast'
];

let roleIdx = 0, charIdx = 0, deleting = false;
const roleEl = document.getElementById('roleText');

function typeWriter() {
  if (!roleEl) return;
  const current = roles[roleIdx];

  if (!deleting) {
    roleEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeWriter, 1800);
      return;
    }
  } else {
    roleEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeWriter, deleting ? 60 : 100);
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeWriter, 600);
});
