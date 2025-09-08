document.addEventListener('click', (event)=>{
        const id = event.target.dataset.id

    if(event.target.dataset.type === 'remove'){
        remove(id).then(()=>{
            event.target.closest('li').remove()
        })
        
    } else if (event.target.dataset.type === "edit"){
        const title = event.target.dataset.title;
        const newTitle = prompt("Новый заголовок?", title);
        
        if(newTitle !== null){
            edit({id, title: newTitle}).then(()=>{
                event.target.closest("li").querySelector('span').innerText = newTitle
            })
        }
    };
})

async function remove(id) {
       await fetch(`/${id}`,{ method: 'DELETE'})
}

async function edit(newNote) {
  await fetch(`/${newNote.id}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "Content-type": "application/json",
    },
    body: JSON.stringify(newNote)
  });
  
}

