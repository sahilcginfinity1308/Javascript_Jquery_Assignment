const Storage = {

save(data){

localStorage.setItem(
"employees",
JSON.stringify(data)
);

},

get(){

return JSON.parse(
localStorage.getItem("employees")
) || [];

},

saveSearch(text){

sessionStorage.setItem(
"search",
text
);

},

getSearch(){

return sessionStorage.getItem(
"search"
) || "";

}

};