let employees = Storage.get();
let editingEmployeeId = null;

if(employees.length === 0){

employees = [

{
id:1,
name:"John Doe",
email:"john@email.com",
department:"IT",
salary:7500,
joiningDate:"2024-01-15"
},

{
id:2,
name:"Jane Smith",
email:"jane@email.com",
department:"HR",
salary:6200,
joiningDate:"2024-02-10"
}

];

Storage.save(employees);

}

function refreshUI(){

UI.renderRows(employees);

UI.updateCards(employees);

}

refreshUI();

function resetFormMode(form){

editingEmployeeId = null;

$("#employeeForm button[type='submit']").text("Save Employee");

if(form){
form.reset();
}

}

$("#employeeForm").on("submit",function(e){

e.preventDefault();

const employeeData={

name:$("#name").val(),

email:$("#email").val(),

department:$("#department").val(),

salary:Number($("#salary").val()),

joiningDate:$("#joiningDate").val()

};

if(editingEmployeeId === null){

employees.push({
id:Date.now(),
...employeeData
});

UI.toast("Employee Added");

}else{

employees = employees.map(emp =>
emp.id === editingEmployeeId
?
{ ...emp, ...employeeData }
:
emp
);

UI.toast("Employee Updated");

}

Storage.save(employees);

refreshUI();

resetFormMode(this);

});

$(document).on(
"click",
".edit-btn",
function(){

const id=
Number(
$(this).data("id")
);

const employeeToEdit = employees.find(
e=>e.id===id
);

if(!employeeToEdit){
UI.toast("Employee not found");
return;
}

editingEmployeeId = id;

$("#name").val(employeeToEdit.name);
$("#email").val(employeeToEdit.email);
$("#department").val(employeeToEdit.department);
$("#salary").val(employeeToEdit.salary);
$("#joiningDate").val(employeeToEdit.joiningDate);

$("#employeeForm button[type='submit']").text("Update Employee");

}
);

$(document).on(
"click",
".delete-btn",
function(){

const id=
Number(
$(this).data("id")
);

employees=
employees.filter(
e=>e.id!==id
);

if(editingEmployeeId === id){
resetFormMode(document.getElementById("employeeForm"));
}

Storage.save(employees);

refreshUI();

UI.toast("Employee Deleted");

}
);

function searchEmployee(){

const keyword=
$("#searchEmployee")
.val()
.toLowerCase();

Storage.saveSearch(keyword);

const filtered=
employees.filter(emp=>

emp.name
.toLowerCase()
.includes(keyword)

||

emp.email
.toLowerCase()
.includes(keyword)

);

UI.renderRows(filtered);

}

$("#searchEmployee").on(
"keyup",
debounce(searchEmployee,400)
);

$("#searchEmployee").val(
Storage.getSearch()
);

searchEmployee();


