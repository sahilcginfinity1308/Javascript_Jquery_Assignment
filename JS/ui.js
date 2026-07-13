const UI = {

renderRows(data){

let html = "";

data.forEach((emp,index)=>{

html += `
<tr>

<td>${index+1}</td>

<td>${emp.name}</td>

<td>${emp.email}</td>

<td>${emp.department}</td>

<td>$${emp.salary}</td>

<td>${emp.joiningDate}</td>

<td>

<button
class="btn btn-primary btn-sm edit-btn action-btn"
data-id="${emp.id}">

Edit

</button>

<button
class="btn btn-danger btn-sm delete-btn"
data-id="${emp.id}">

Delete

</button>

</td>

</tr>
`;

});

$("#employeeTableBody").html(html);

},

updateCards(data){

const totalEmployees=data.length;

const totalSalary=data.reduce(
(sum,e)=>sum+Number(e.salary),
0
);

const avgSalary=
data.length
?
Math.round(totalSalary/data.length)
:
0;

const departments=
new Set(
data.map(e=>e.department)
);

$("#totalEmployees").text(
totalEmployees
);

$("#totalSalary").text(
"$"+totalSalary.toLocaleString()
);

$("#avgSalary").text(
"$"+avgSalary.toLocaleString()
);

$("#departmentCount").text(
departments.size
);

},

toast(msg){

const toast=$("#toast");

toast.text(msg);

toast.addClass("show");

setTimeout(()=>{
toast.removeClass("show");
},3000);

}

};