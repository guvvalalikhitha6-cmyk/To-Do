function updateCount(){

let total=document.querySelectorAll("#list li").length;

document.getElementById("count").innerHTML=total;

}

function addTask(){

let task=document.getElementById("task").value.trim();

if(task==""){

alert("Please enter a task");

return;

}

let li=document.createElement("li");

let text=document.createElement("span");

text.innerHTML=task;

li.appendChild(text);

let actions=document.createElement("div");

actions.className="actions";

let done=document.createElement("button");

done.innerHTML="✓";

done.onclick=function(){

li.classList.toggle("completed");

};

let del=document.createElement("button");

del.innerHTML="🗑";

del.onclick=function(){

li.remove();

updateCount();

};

actions.appendChild(done);

actions.appendChild(del);

li.appendChild(actions);

document.getElementById("list").appendChild(li);

document.getElementById("task").value="";

updateCount();

}

function clearAll(){

document.getElementById("list").innerHTML="";

updateCount();

}

document.getElementById("task").addEventListener("keypress",function(e){

if(e.key==="Enter"){

addTask();

}

});