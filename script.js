const novelas = [
 {titulo:"Avenida Brasil",ano:"2012",genero:"Drama",cor1:"#b94731",cor2:"#e58b3b",resumo:"A história acompanha Nina, que retorna ao Brasil com uma nova identidade para acertar contas com Carminha, a mulher que marcou sua infância de forma cruel. Entre segredos, conflitos familiares e reviravoltas, a trama se desenrola no bairro do Divino.",personagens:"Nina, Carminha, Jorginho, Tufão e Max."},
 {titulo:"O Clone",ano:"2001",genero:"Romance",cor1:"#147d86",cor2:"#39b6a5",resumo:"A paixão entre Jade e Lucas atravessa culturas, escolhas e muitos obstáculos. Ao mesmo tempo, a história aborda a clonagem humana por meio de um experimento científico que muda o destino de várias pessoas.",personagens:"Jade, Lucas, Leo, Albieri e Said."},
 {titulo:"Senhora do Destino",ano:"2004",genero:"Drama",cor1:"#9c3c67",cor2:"#e58c9d",resumo:"Maria do Carmo enfrenta dificuldades desde jovem e nunca desiste de encontrar a filha que lhe foi tirada. Anos depois, sua busca se cruza com a vida de uma mulher que guarda um grande segredo.",personagens:"Maria do Carmo, Nazaré, Isabel e Giovanni."},
 {titulo:"Pantanal",ano:"2022",genero:"Aventura",cor1:"#315e48",cor2:"#91a85d",resumo:"No cenário do Pantanal, duas gerações de uma família vivem disputas, amores e conflitos ligados à terra e à natureza. A história mistura drama familiar, lendas e a força do ambiente pantaneiro.",personagens:"Jove, Juma, José Leôncio, Tenório e Velho do Rio."},
 {titulo:"Cheias de Charme",ano:"2012",genero:"Comédia",cor1:"#c05a32",cor2:"#edb54c",resumo:"Três trabalhadoras domésticas se aproximam e acabam formando um grupo musical que conquista o público. A fama transforma suas vidas e provoca situações divertidas, além de rivalidades e romances.",personagens:"Rosário, Penha, Cida e Chayene."},
 {titulo:"Vale Tudo",ano:"1988",genero:"Drama",cor1:"#465b8f",cor2:"#9b75b9",resumo:"A relação entre uma mãe honesta e uma filha ambiciosa coloca em debate ética, poder e corrupção. A novela acompanha escolhas muito diferentes e os efeitos que elas provocam na família e na sociedade.",personagens:"Raquel, Maria de Fátima, Ivan e Odete Roitman."}
];

const grade=document.getElementById("grade"), pesquisa=document.getElementById("pesquisa"), filtro=document.getElementById("filtro-genero");
function render(){
 const termo=pesquisa.value.trim().toLocaleLowerCase("pt-BR"), genero=filtro.value;
 const lista=novelas.filter(n=>(genero==="Todas"||n.genero===genero)&&(`${n.titulo} ${n.resumo} ${n.personagens}`.toLocaleLowerCase("pt-BR").includes(termo)));
 grade.innerHTML=lista.map((n,i)=>`<article class="card"><div class="capa" style="--c1:${n.cor1};--c2:${n.cor2}"><strong>${n.titulo}</strong></div><div class="card-corpo"><span class="meta">${n.genero} • ${n.ano}</span><h3>${n.titulo}</h3><p>${n.resumo.slice(0,128)}...</p><button class="ver-mais" data-index="${novelas.indexOf(n)}">Ler resumo completo →</button></div></article>`).join("");
 document.getElementById("contador").textContent=`${lista.length} ${lista.length===1?"novela":"novelas"}`;
 document.getElementById("vazio").hidden=lista.length!==0;
 document.querySelectorAll(".ver-mais").forEach(btn=>btn.addEventListener("click",()=>abrir(novelas[Number(btn.dataset.index)])));
}
function abrir(n){
 document.getElementById("modal-genero").textContent=n.genero;
 document.getElementById("modal-titulo").textContent=n.titulo;
 document.getElementById("modal-ano").textContent=`Novela • ${n.ano}`;
 document.getElementById("modal-resumo").textContent=n.resumo;
 document.getElementById("modal-personagens").textContent=n.personagens;
 document.getElementById("detalhe").showModal();
}
pesquisa.addEventListener("input",render);filtro.addEventListener("change",render);
document.getElementById("fechar").addEventListener("click",()=>document.getElementById("detalhe").close());
document.getElementById("detalhe").addEventListener("click",e=>{if(e.target.id==="detalhe")e.target.close()});
render();