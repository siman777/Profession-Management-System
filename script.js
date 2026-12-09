


const container=document.querySelector(".added-employee");
let dataArr =JSON.parse(localStorage.getItem("employee")) || [];
const btn = document.querySelector(".btn");
let counter=JSON.parse(localStorage.getItem("counter")) || 1;
const msg=document.querySelector(".err-msg");

function saveData(){
    localStorage.setItem("employee",JSON.stringify(dataArr));
    localStorage.setItem("counter",counter);
}

btn.addEventListener("click", (e) => {
    e.preventDefault();
    const n = document.querySelector("#name").value.trim();
    const p = document.querySelector("#profession").value.trim();
    const a = document.querySelector("#age").value.trim();
    if(n==="" || p==="" || a===""){
        msg.style.opacity=1;
        msg.style.color="red";
        msg.textContent="Error : Please Make sure All the field before adding in an employee";
        return;
    }
    const newObj = {
        id:counter,
        name: n,
        profession: p,
        age: Number(a)
    }
    dataArr.push(newObj);
    counter++;
    saveData();
    msg.style.opacity=1;
    msg.style.color="green";
    msg.textContent="Success : Message Added";
    console.log(dataArr);
    displayData(dataArr);
})

function displayData(dataArr){
    container.innerHTML="";
    if (dataArr.length === 0) {
        const para = document.createElement("p");
        para.textContent = "No Data Found";
        container.appendChild(para);
    }
    else {
        dataArr.map((element, index,arr) => {
            const employee=document.createElement("div");
            employee.className="added-emp";

            employee.innerHTML=`
                <div class="emp-info">
                    <p></p>
                    <p></p>
                    <p></p>
                </div>
                <button type="button" class="del-btn" id="${element.id}">Delete</button>
            `;

            const details=employee.querySelectorAll(".emp-info p");
            details[0].textContent=element.name;
            details[1].textContent=element.profession;
            details[2].textContent=element.age;

            const deletebtn=employee.querySelector(".del-btn");
            deletebtn.addEventListener("click",()=>{
                delbtn(element.id);
            })

            container.appendChild(employee);
        })
    }
}

function delbtn(id){
    let index=dataArr.findIndex(element=>element.id===id);
    if(index!==-1) dataArr.splice(index,1);
    saveData();
    displayData(dataArr);
}

displayData(dataArr);