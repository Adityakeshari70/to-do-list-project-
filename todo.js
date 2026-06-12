let date = document.querySelector('.date')
let input = document.querySelector('.task-input')
let addbutton = document.querySelector('.add-task')
let statusitem = document.querySelector('.status-item')
let taskbox = document.querySelector('.task')
let taskleft = document.querySelector('.item')

let completed = document.querySelector('.completed')
let clear = document.querySelector('.clear')
let completedstatus = document.querySelector('.completed')
let activestatus = document.querySelector('.active')
let allstatus = document.querySelector('.all')
let datesource =  new Date();



let datedata = datesource.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    })

date.innerText =  datedata




addbutton.addEventListener('click',()=>{
    if(input.value.trim() !== ''){

        let inputvalue = input.value

        let element = document.createElement('div')
        element.className = "task-item"

        let checkbox = document.createElement('input')
        checkbox.type = "checkbox"
       

      let taskinfo = document.createElement('p')
     
      taskinfo.innerText = inputvalue
      taskinfo.classList = 'active'

      
    element.append(checkbox,taskinfo)
      taskbox.appendChild(element)
      
      
      input.value = '';


      let left = taskbox.querySelectorAll('*').length / 3
      taskleft.innerText = left
      
      checkbox.addEventListener("change",()=>{
          if(checkbox.checked){
              taskinfo.style.textDecoration = "line-through"
              taskinfo.style.color = 'gray'
              taskinfo.classList = 'checked'
        
            }
            else{
                taskinfo.style.textDecoration = "none"
                taskinfo.style.color = 'none'
            }
        })

        

allstatus.addEventListener('click', ()=>{
    allstatus.className = 'all'
    completedstatus.classList = ''
    activestatus.className = ''
    taskleft.innerText = left

    if(element.classList.contains('hidden')){
element.classList.remove('hidden')
    }
    
})



activestatus.addEventListener('click',()=>{
    allstatus.classList = ''
    completedstatus.classList = ''
activestatus.className = 'all'


if(taskinfo.className == 'checked'){
    
    element.classList.add('hidden')
    
}
else if (taskinfo.className == 'active'){
    element.classList.remove('hidden')
    
}
let taskactive = document.querySelectorAll('.hidden').length
taskleft.innerText = left -taskactive




})




completedstatus.addEventListener('click',()=>{
allstatus.classList = ''
activestatus.className = ''
completedstatus.className = 'all'


if (element.classList.contains('hidden')) {
    element.classList.remove('hidden')
}
else if(taskinfo.className == 'active'){
    element.classList.add('hidden')
    
}

let taskactivee = document.querySelectorAll('.hidden').length
taskleft.innerText = left - taskactivee




})



    
    }
    
    
})

clear.addEventListener('click', ()=>{
    taskbox.innerHTML = ''
    taskleft.innerText = ""
})


