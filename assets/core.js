(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.CasamentoCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
var SCHEMA=[{"chave": "dados", "titulo": "1. Dados do casamento", "tituloCampo": "nomes", "campos": [{"nome": "nomes", "rotulo": "Nomes do casal", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "data", "rotulo": "Data do casamento", "tipo": "date", "obrigatorio": true, "opcoes": []}, {"nome": "local", "rotulo": "Local", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "teto", "rotulo": "Teto de gastos em reais", "tipo": "money", "obrigatorio": true, "opcoes": []}], "ajuda": "Eu guardo um único casamento neste aparelho. Salvar de novo atualiza estes dados.", "singular": true}, {"chave": "fornecedores", "titulo": "2. Fornecedores e pagamentos", "tituloCampo": "nome", "campos": [{"nome": "nome", "rotulo": "Fornecedor", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "categoria", "rotulo": "Categoria", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "contato", "rotulo": "Contato anotado por você", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "total", "rotulo": "Valor total em reais", "tipo": "money", "obrigatorio": true, "opcoes": []}, {"nome": "pago", "rotulo": "Valor já pago em reais", "tipo": "money", "obrigatorio": false, "opcoes": []}, {"nome": "vencimento", "rotulo": "Próximo vencimento", "tipo": "date", "obrigatorio": false, "opcoes": []}, {"nome": "contratado", "rotulo": "Contrato fechado", "tipo": "checkbox", "obrigatorio": false, "opcoes": []}, {"nome": "notas", "rotulo": "Anotações", "tipo": "textarea", "obrigatorio": false, "opcoes": []}], "ajuda": "Eu somo no comprometido somente fornecedor marcado como contratado. Orçamento em análise não entra na conta.", "singular": false}, {"chave": "convidados", "titulo": "3. Convidados e confirmação", "tituloCampo": "nome", "campos": [{"nome": "nome", "rotulo": "Nome", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "grupo", "rotulo": "Grupo ou lado", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "acompanhantes", "rotulo": "Acompanhantes", "tipo": "int", "obrigatorio": false, "opcoes": []}, {"nome": "rsvp", "rotulo": "Confirmação", "tipo": "select", "obrigatorio": true, "opcoes": ["Pendente", "Confirmado", "Recusado"]}, {"nome": "mesa", "rotulo": "Mesa", "tipo": "text", "obrigatorio": false, "opcoes": []}], "ajuda": "Eu somo a pessoa e os acompanhantes somente quando a confirmação está como Confirmado.", "singular": false}, {"chave": "tarefas", "titulo": "4. Tarefas até o grande dia", "tituloCampo": "tarefa", "campos": [{"nome": "tarefa", "rotulo": "Tarefa", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "prazo", "rotulo": "Prazo", "tipo": "date", "obrigatorio": false, "opcoes": []}, {"nome": "responsavel", "rotulo": "Responsável", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "feita", "rotulo": "Tarefa feita", "tipo": "checkbox", "obrigatorio": false, "opcoes": []}], "ajuda": "Eu conto as tarefas abertas no resumo para a reta final não depender de memória.", "singular": false}];
var RESUMO=[["dias", "Dias até o casamento", ""], ["comprometido", "Comprometido com contratados", "money"], ["faltaPagar", "Falta pagar", "money"], ["saldoTeto", "Saldo do teto", "money"], ["confirmados", "Pessoas confirmadas", ""], ["tarefasAbertas", "Tarefas abertas", ""]];
function texto(v){return String(v==null?"":v).trim();}
function numero(v){if(v===""||v==null)return NaN;var n=Number(String(v).replace(",","."));return Number.isFinite(n)?n:NaN;}
function arredondar(n){return Math.round((numero(n)||0)*100)/100;}
function lista(estado,chave){return estado&&Array.isArray(estado[chave])?estado[chave]:[];}
function soma(itens,campo){return (itens||[]).reduce(function(s,x){var n=numero(x[campo]);return s+(Number.isFinite(n)?n:0);},0);}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(texto(s)))return false;var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function diasEntre(a,b){if(!dataValida(a)||!dataValida(b))return 0;function ms(s){var p=s.split("-").map(Number);return Date.UTC(p[0],p[1]-1,p[2]);}return Math.round((ms(b)-ms(a))/86400000);}
function somarDias(s,n){var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function secao(chave){return SCHEMA.filter(function(c){return c.chave===chave;})[0];}
function regras(c,a,e){
 if(c==="fornecedores"&&numero(a.pago)>numero(a.total))e.push("O valor pago não pode passar do valor total do fornecedor.");
 if(c==="dados"&&numero(a.teto)<=0)e.push("Informe um teto de gastos maior que zero.");
 if(c==="convidados"&&["Pendente","Confirmado","Recusado"].indexOf(texto(a.rsvp))<0)e.push("Escolha a situação da confirmação.");
}
function contratados(e){return lista(e,"fornecedores").filter(function(x){return x.contratado;});}
function pessoasConfirmadas(e){return lista(e,"convidados").filter(function(x){return x.rsvp==="Confirmado";}).reduce(function(s,x){return s+1+(numero(x.acompanhantes)||0);},0);}
function resumo(estado,hoje){
 estado=estado||{};var d=lista(estado,"dados")[0]||{},f=contratados(estado);
 var comprometido=soma(f,"total"),pago=soma(f,"pago");
 return {dias:d.data?diasEntre(hoje,d.data):0,comprometido:arredondar(comprometido),pago:arredondar(pago),faltaPagar:arredondar(comprometido-pago),saldoTeto:arredondar((numero(d.teto)||0)-comprometido),confirmados:pessoasConfirmadas(estado),pendentes:lista(estado,"convidados").filter(function(x){return x.rsvp==="Pendente";}).length,tarefasAbertas:lista(estado,"tarefas").filter(function(x){return !x.feita;}).length,fornecedoresEmAnalise:lista(estado,"fornecedores").filter(function(x){return !x.contratado;}).length};
}
function validar(chave,a){
 var e=[],c=secao(chave);a=a||{};if(!c)return ["Seção desconhecida."];
 c.campos.forEach(function(f){
  var v=a[f.nome];
  if(f.obrigatorio&&f.tipo!=="checkbox"&&(v==null||texto(v)===""))e.push("Informe o campo "+f.rotulo+".");
  if(f.tipo==="date"&&texto(v)&&!dataValida(v))e.push("Informe uma data válida no campo "+f.rotulo+".");
  if((f.tipo==="money"||f.tipo==="int")&&texto(v)!==""){var n=numero(v);if(!Number.isFinite(n)||n<0)e.push("O campo "+f.rotulo+" deve ser número igual ou maior que zero.");else if(f.tipo==="int"&&!Number.isInteger(n))e.push("O campo "+f.rotulo+" deve ser número inteiro.");}
 });
 regras(chave,a,e);return e;
}
function normalizar(chave,a){
 var c=secao(chave),saida={id:texto(a&&a.id)};if(!c)return saida;
 c.campos.forEach(function(f){var v=a[f.nome];
  if(f.tipo==="checkbox")saida[f.nome]=!!v;
  else if(f.tipo==="money"||f.tipo==="int")saida[f.nome]=texto(v)===""?0:numero(v);
  else saida[f.nome]=texto(v);});
 return saida;
}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function gerarCSV(estado){
 var linhas=[["Seção","Registro","Campo","Valor"]];
 SCHEMA.forEach(function(c){lista(estado,c.chave).forEach(function(item){
  c.campos.forEach(function(f){var v=item[f.nome];linhas.push([c.titulo,item[c.tituloCampo]||"",f.rotulo,f.tipo==="checkbox"?(v?"Sim":"Não"):v]);});
 });});
 return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");
}
return {SCHEMA:SCHEMA,RESUMO:RESUMO,escapeHtml:escapeHtml,dataValida:dataValida,diasEntre:diasEntre,validar:validar,normalizar:normalizar,resumo:resumo,gerarCSV:gerarCSV,pessoasConfirmadas:pessoasConfirmadas,numero:numero};
});
