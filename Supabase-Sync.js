
// supabase-sync.js - Projeto Listas 2027
// Carrega qualificacoes do Supabase e atualiza os cards na tela (Vercel/GitHub)
(function(){
  var URL = "https://mbkwnkagdqkdpavdbrf.supabase.co/rest/v1/qualificacoes?select=codigo,dados";
  var KEY = "sb_publishable_k3MN9DUfmoQOnXFei-HeHA_PIDewvvp";
  function aplicar(lista){
    if(!Array.isArray(lista)) return;
    lista.forEach(function(row){
      var d = row.dados || {};
      var codigo = String(row.codigo || d.codigo || "");
      if(!codigo) return;
      // Procura qualquer elemento que contenha o codigo ou o nome da escola
      var els = Array.prototype.slice.call(document.querySelectorAll("body *"));
      els.forEach(function(el){
        if(el.children && el.children.length>0) return;
        var t = (el.textContent||"").trim();
        if(t === codigo || t.indexOf("Centro de Educação Internacional COC")>=0){
          // Marca o card pai
          var card = el.closest("div");
          if(card && !card.dataset.supabaseOk){
            card.dataset.supabaseOk = "1";
            var badge = document.createElement("div");
            badge.textContent = "Qualificada • " + (d.alunos||"") + " alunos • Lista recolhida";
            badge.style.cssText = "background:#BAFF39;color:#111;font-weight:800;font-size:12px;padding:6px 10px;border-radius:999px;margin-top:6px;display:inline-block";
            card.appendChild(badge);
          }
        }
      });
      // Guarda para o app ler depois, se ele consultar
      try{ localStorage.setItem("supabase_quali_"+codigo, JSON.stringify(d)); }catch(e){}
    });
    try{ localStorage.setItem("supabase_qualificacoes_atualizado", new Date().toISOString()); }catch(e){}
  }
  function carregar(){
    fetch(URL, {headers:{apikey:KEY, Authorization:"Bearer "+KEY}})
      .then(function(r){ return r.json(); })
      .then(aplicar)
      .catch(function(e){ console.log("Supabase sync:", e); });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", carregar);
  else carregar();
  // Roda de novo quando o app trocar de aba / recarregar lista
  setInterval(carregar, 15000);
  document.addEventListener("click", function(){ setTimeout(carregar, 800); });
})();
