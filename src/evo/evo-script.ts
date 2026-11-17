// Original site behaviour (tabs, form, menu, logo fit)
// @ts-nocheck
export function initEvo(){

(function(){
  var SERVICES = {
    verslui: [
      ["Transportas ir logistika","Krovinių, vežėjo civilinės atsakomybės (CMR) ir transporto priemonių parko draudimas."],
      ["Statyba ir nekilnojamasis turtas","Statybos darbų, pastatų, projektuotojų ir rangovų atsakomybės draudimas."],
      ["Gamyba, prekyba ir paslaugos","Turto, įrangos, verslo nutrūkimo ir bendroji civilinė atsakomybė."],
      ["Žemės ūkis ir miškininkystė","Technikos, ūkio pastatų, pasėlių ir gyvulių draudimas."],
      ["Darbuotojų draudimas","Sveikatos, nelaimingų atsitikimų ir gyvybės draudimas kaip darbuotojų motyvacijos priemonė."],
      ["Vadovų civilinė atsakomybė (D&O)","Apsauga vadovams ir valdybos nariams nuo asmeninės atsakomybės."],
      ["Kreditų ir garantijų draudimas","Prekybos kreditų rizikos ir laidavimo raštų sprendimai."],
      ["Įmonės rizikų valdymas","Rizikų įvertinimas ir draudimo programos pritaikymas jūsų veiklai."]
    ],
    privatiems: [
      ["Privalomasis automobilio draudimas (TPVCA)","Privalomas visiems vairuotojams. Palyginame kainas ir sąlygas."],
      ["KASKO draudimas","Apsauga nuo eismo įvykių, vagystės ir kitų žalų jūsų automobiliui."],
      ["Turto draudimas","Būsto, namų turto ir statinių apsauga nuo gaisro, užliejimo ir vagysčių."],
      ["Kelionių draudimas","Medicininės išlaidos, bagažas ir kelionės atšaukimas visame pasaulyje."],
      ["Nelaimingų atsitikimų draudimas","Išmoka įvykus traumai darbe, namuose ar laisvalaikiu."],
      ["Asmens civilinė atsakomybė","Apsauga, jei netyčia padarysite žalos kitam žmogui ar jo turtui."],
      ["Sveikatos draudimas","Papildoma sveikatos priežiūra ir tarptautinis sveikatos draudimas."],
      ["Gyvybės draudimas","Finansinė apsauga artimiesiems ir kaupimas ateičiai."]
    ]
  };

  var grid = document.getElementById("svc-grid");
  var tabs = document.querySelectorAll(".tab");
  var select = document.getElementById("f-type");

  function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

  function render(key){
    grid.innerHTML = SERVICES[key].map(function(s){
      return '<article class="svc"><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p>'
        + '<button class="svc-cta" type="button" data-v="'+esc(s[0])+'">Gauti pasiūlymą</button></article>';
    }).join("");
    tabs.forEach(function(t){
      var on = t.getAttribute("data-tab") === key;
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    grid.setAttribute("aria-labelledby", "tab-" + key);
  }

  function buildSelect(){
    var html = '<option value="">Dar nežinau, reikia konsultacijos</option>';
    [["verslui","Verslui"],["privatiems","Privatiems"]].forEach(function(g){
      html += '<optgroup label="'+g[1]+'">' + SERVICES[g[0]].map(function(s){
        return '<option value="'+esc(s[0])+'">'+esc(s[0])+'</option>';
      }).join("") + '</optgroup>';
    });
    select.innerHTML = html;
  }

  tabs.forEach(function(t){ t.addEventListener("click", function(){ render(t.getAttribute("data-tab")); }); });
  grid.addEventListener("click", function(e){
    var b = e.target.closest(".svc-cta");
    if(!b) return;
    select.value = b.getAttribute("data-v");
    document.getElementById("pasiulymas").scrollIntoView({behavior:"smooth", block:"center"});
    setTimeout(function(){ document.getElementById("f-name").focus({preventScroll:true}); }, 450);
  });

  document.querySelectorAll("[data-prefill]").forEach(function(a){
    a.addEventListener("click", function(){ select.value = a.getAttribute("data-prefill"); });
  });

  var hasMenu = document.getElementById("has-menu");
  document.querySelectorAll(".submenu a[data-tab]").forEach(function(a){
    a.addEventListener("click", function(){
      render(a.getAttribute("data-tab"));
      hasMenu.classList.add("closed");
      if(document.activeElement && document.activeElement.blur){ document.activeElement.blur(); }
    });
  });
  hasMenu.addEventListener("mouseleave", function(){ hasMenu.classList.remove("closed"); });

  var form = document.getElementById("pasiulymas");
  var done = document.getElementById("form-done");
  form.addEventListener("submit", function(e){
    e.preventDefault();
    if(!form.checkValidity()){ form.reportValidity(); return; }
    var name = document.getElementById("f-name").value.trim().split(/\s+/)[0] || "";
    done.hidden = false;
    done.innerHTML = '<strong>Ačiū' + (name ? ', ' + esc(name) : '') + '!</strong>Tai peržiūros versija, todėl užklausa dar niekur neišsiųsta. Kol forma nesujungta su el. paštu, rašykite info@evobroker.lt.';
  });

  var nav = document.getElementById("nav");
  var mb = document.getElementById("menu-btn");
  mb.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    mb.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function(e){
    if(e.target.tagName === "A"){ nav.classList.remove("open"); mb.setAttribute("aria-expanded","false"); }
  });

  buildSelect();
  render("verslui");

  /* EVO mark letters are 319 of 553 units tall; BROKER capitals are 86% of that and share the baseline */
  function fitLogo(){
    var LETTER = 319/553;
    document.querySelectorAll(".logo").forEach(function(logo){
      var mark = logo.querySelector(".logo-mark"), txt = logo.querySelector(".logo-broker");
      if(!mark || !txt) return;
      var H = mark.getBoundingClientRect().height;
      if(!H) return;
      var cs = getComputedStyle(txt), fam = cs.fontFamily, w = cs.fontWeight;
      var ctx = document.createElement("canvas").getContext("2d");
      ctx.font = w + " 100px " + fam;
      var cap = ctx.measureText("E").actualBoundingBoxAscent / 100;
      if(!cap) return;
      var fs = (H * LETTER * 0.86) / cap;
      txt.style.fontSize = fs + "px";
      ctx.font = w + " " + fs + "px " + fam;
      var m = ctx.measureText("E");
      var asc = m.fontBoundingBoxAscent || fs * 0.95, desc = m.fontBoundingBoxDescent || fs * 0.25;
      var below = (fs - (asc + desc)) / 2 + desc;
      txt.style.transform = "translateY(" + below + "px)";
    });
  }
  fitLogo();
  if(document.fonts){ if(document.fonts.ready){ document.fonts.ready.then(fitLogo); } if(document.fonts.addEventListener){ document.fonts.addEventListener("loadingdone", fitLogo); } }

})();

}
