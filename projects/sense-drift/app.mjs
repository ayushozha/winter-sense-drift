const $=q=>document.querySelector(q)
import {solve} from './model.mjs'
const fields=["target","lines"]
let result
function esc(text){const t=document.createElement('span');t.textContent=String(text);return t.innerHTML}
function draw(){
 try{
 result=solve(...fields.map(id=>$('#'+id).value))
 $('#headline').textContent=result.title
 $('#output').innerHTML=Object.entries(result.periods).map(([year,values])=>'<div class="band">'+year+'<div>'+values.map((v,i)=>v?'<i aria-label="Group '+(i+1)+' · '+v+' usages" style="background:'+result.colors[i]+';flex:'+v+'"></i>':'').join('')+'</div></div>').join('')+result.keys.map((k,i)=>'<div class="key"><i style="background:'+result.colors[i]+'"></i>'+esc(k)+'</div>').join('')+'<p>Bars show each group’s share within one sample year.</p>'
 $('#export').disabled=false
 }catch(e){$('#headline').textContent='Check the input';$('#output').textContent=e.message;$('#export').disabled=true}
}
for(const id of fields)$('#'+id).oninput=draw
$('#reset').onclick=()=>{
 for(const id of fields){const field=$('#'+id);field.value=field.tagName==='SELECT'?field.options[0].value:field.defaultValue}
 draw()
}
$('#change').onclick=()=>{$('#target').value='cloud';$('#lines').value='1920 | cloud in bright sky\n1920 | dark cloud in sky\n2000 | cloud in blue sky\n2000 | cloud storage data\n2020 | cloud storage service\n2020 | private cloud storage';draw()}
$('#export').onclick=()=>{
 const a=document.createElement('a');a.download='sense-drift.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
draw()
