// LETREROS: arma el cartel del título en dos chapas, con una bola 8 en lugar de la primera "o". El vaivén está en letreros.css
{
const viste=()=>{const e=document.querySelector('#ov.lobby .lt');if(!e||e.classList.contains('dos'))return;
 e.setAttribute('aria-label',e.textContent);e.classList.add('dos');
 e.innerHTML='<span class="l1" aria-hidden="true">P<i>o</i>cket of</span><span class="l2" aria-hidden="true">Ruin</span>'};
BAR.parte({n:'letreros',entra(){viste()}});
}
