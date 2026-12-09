/* Presentation helpers; scientific modules remain unchanged. */
(()=>{
 const nav=[...document.querySelectorAll('nav button[data-tab]')];
 const sync=()=>{for(const b of nav){const active=b.classList.contains('active');if(active){b.setAttribute('aria-current','page');document.getElementById('currentPage').textContent=b.textContent.replace(/^\d+\.\s*/, '');}else b.removeAttribute('aria-current');}};
 const observer=new MutationObserver(sync);nav.forEach(b=>observer.observe(b,{attributes:true,attributeFilter:['class']}));sync();
 for(const label of document.querySelectorAll('.filebtn')){label.tabIndex=0;label.setAttribute('role','button');label.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();label.querySelector('input').click();}});}
 const upload=document.querySelector('.upload'),input=document.getElementById('calFiles');
 for(const event of ['dragenter','dragover'])upload.addEventListener(event,e=>{e.preventDefault();upload.classList.add('dragging');});
 for(const event of ['dragleave','drop'])upload.addEventListener(event,e=>{e.preventDefault();upload.classList.remove('dragging');});
 upload.addEventListener('drop',e=>{const files=[...e.dataTransfer.files];if(!files.length)return;if(files.some(f=>!/\.txt$/i.test(f.name))){alert('Selecione apenas arquivos TXT.');return;}const dt=new DataTransfer();files.forEach(f=>dt.items.add(f));input.files=dt.files;input.dispatchEvent(new Event('change',{bubbles:true}));});
 const body=document.querySelector('#sampleTable tbody');const empty=()=>{if(!body.children.length){const tr=body.insertRow();tr.className='empty-row';const td=tr.insertCell();td.colSpan=5;td.textContent='Nenhuma amostra importada. Selecione arquivos TXT para começar.';}};new MutationObserver(empty).observe(body,{childList:true});empty();
})();
