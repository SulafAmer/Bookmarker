var siteNameInput=document.getElementById("siteName");
var siteUrlInput=document.getElementById("siteURL");
var tableContent=document.getElementById("table-content");
var sitesList;
if(localStorage.getItem("websites")!=null){
sitesList=JSON.parse(localStorage.getItem("websites"));
displaySites();

}
else{
    sitesList=[];
}
var urlRegex = /^(?:(?:https?):\/\/)?(?:www\.)?(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}(?::\d{2,5})?(?:\/[^\s]*)?$/i;
function setValidity(el, ok) {
  el.classList.remove("is-valid", "is-invalid");
  el.classList.add(ok ? "is-valid" : "is-invalid");
}
function validateURL() {
  var ok = urlRegex.test(siteUrlInput.value.trim());
  setValidity(siteUrlInput, ok);
  return ok;
}



function addSite(){
  var urlOk = validateURL();
  if (!urlOk) {
    return;
  }

    var website={
    name:siteNameInput.value,
    url:siteUrlInput.value.trim().startsWith("http") 
         ? siteUrlInput.value.trim() 
         : "https://" + siteUrlInput.value.trim()
 }
 sitesList.push(website);
 localStorage.setItem("websites",JSON.stringify(sitesList));
 clearForm();
 displaySites();

};
function clearForm(){
siteNameInput.value=null;
siteUrlInput.value=null;
  siteUrlInput.classList.remove("is-valid", "is-invalid");    
};
function displaySites(){
    var cartoona=``;
    for(var i=0;i<sitesList.length;i++){
        cartoona+=`
        
    <tr class="d-flex justify-content-between border-bottom w-100">
    <td class="w-25">${i+1}</td>
    <td class="w-25">${sitesList[i].name}</td>
    <td class="w-25"><a class="btn visit-btn" href="${sitesList[i].url}"><i class="fa-solid fa-eye"></i> Visit</a></td>
    <td class="w-25"><div class="btn delete-btn" onclick="deleteSite(${i})"><i class="fa-solid fa-trash"></i> Delete</div></td>
    </tr> `
    }
    tableContent.innerHTML=cartoona;
    
}
function deleteSite(deleteIndex){
sitesList.splice(deleteIndex,1);
 localStorage.setItem("websites",JSON.stringify(sitesList));
displaySites();
}
