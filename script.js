/* ---------------- LOGIN DATABASE ---------------- */

const users = {

doctor1: { password: "doctor123", role: "doctor" },

patient1: { password: "patient123", role: "patient" }

};



/* ---------------- SUPABASE CONFIG ---------------- */

/*
IMPORTANT:
Before running this project, replace the following values with your own Supabase credentials.

*/

const supabaseUrl = "INSERT_YOUR_SUPABASE_URL"

const supabaseKey = "INSERT_YOUR_SUPABASE_ANON_KEY"

let client = null

if(typeof supabase !== "undefined"){
client = supabase.createClient(supabaseUrl, supabaseKey)
}



/* ---------------- LOGIN FUNCTION ---------------- */

function login(){

const username = document.getElementById("username").value
const password = document.getElementById("password").value

const user = users[username]

if(user && user.password === password){

localStorage.setItem("role", user.role)

if(user.role === "doctor"){
window.location.href = "doctor.html"
}

else{
window.location.href = "patient.html"
}

}

else{
document.getElementById("error").innerText = "Invalid credentials"
}

}



/* ---------------- LOGOUT ---------------- */

function logout(){

localStorage.clear()
window.location.href = "login.html"

}



/* ---------------- PAGE SECURITY ---------------- */

function checkAccess(){

const role = localStorage.getItem("role")
const page = window.location.href

// if not logged in
if(!role){
window.location.href = "login.html"
return
}

// doctor page protection
if(page.includes("doctor.html") && role !== "doctor"){
window.location.href = "login.html"
}

// patient page protection
if(page.includes("patient.html") && role !== "patient"){
window.location.href = "login.html"
}

}

checkAccess()



/* ---------------- FILE UPLOAD ---------------- */

async function uploadFile(){

if(!client) return

const fileInput = document.getElementById("fileInput")
if(!fileInput) return

const file = fileInput.files[0]

if(!file){
alert("Please select a file")
return
}

const allowedTypes = [
"application/pdf",
"image/png",
"image/jpeg"
]

if(!allowedTypes.includes(file.type)){
alert("Only PDF, PNG, JPG files allowed")
return
}

if(file.size > 5 * 1024 * 1024){
alert("File too large (Max 5MB)")
return
}

const fileName = Date.now() + "_" + file.name

const { error } = await client.storage
.from("Secure-files")
.upload(fileName,file,{upsert:true})

if(error){
console.log(error)
alert("Upload failed")
return
}

console.log("UPLOAD LOG")
console.log("File:",file.name)
console.log("Time:",new Date().toLocaleString())

alert("File uploaded securely")

loadFiles()

}



/* ---------------- LIST FILES ---------------- */

async function loadFiles(){

if(!client) return

const list = document.getElementById("fileList")
if(!list) return

list.innerHTML = "Loading..."

const { data, error } = await client.storage
.from("Secure-files")
.list()

if(error){
console.log(error)
list.innerHTML = "Error loading files"
return
}

list.innerHTML = ""

data.forEach(file => {


if(file.name === ".emptyFolderPlaceholder") return

const li = document.createElement("li")
const role = localStorage.getItem("role")

if(role === "patient"){
    li.innerHTML =
    file.name +
    ` <button onclick="downloadFile('${file.name}')">Generate Secure Link</button>`
} else {
    li.innerHTML = file.name
}


list.appendChild(li)

})

}



/* ---------------- DOWNLOAD LINK ---------------- */

async function downloadFile(filename){

if(!client) return

const { data, error } = await client.storage
.from("Secure-files")
.createSignedUrl(filename,60)

if(error){
console.log(error)
alert("Error generating secure link")
return
}

const url = data.signedUrl

const linkBox = document.getElementById("downloadLink")
const qrBox = document.getElementById("qrcode")

if(!linkBox || !qrBox) return

linkBox.innerHTML =
`<a id="secureLink" href="${url}" target="_blank">Download Securely</a>
<p id="timer">Link expires in 60 seconds</p>`

QRCode.toCanvas(qrBox,url)

let timeLeft = 60

const countdown = setInterval(() => {

timeLeft--

const timerElement = document.getElementById("timer")

if(timerElement){
timerElement.innerText = "Link expires in " + timeLeft + " seconds"
}

if(timeLeft <= 0){

clearInterval(countdown)

const link = document.getElementById("secureLink")

if(link){
link.remove()
}

document.getElementById("timer").innerText =
"Download link expired for security reasons."

qrBox.style.display="none"

}

},1000)

}



/* ---------------- AUTO LOAD FILES ---------------- */

loadFiles()