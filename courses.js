function enroll_submit(){
    let enroll = document.querySelector(".enroll-msg");

    enroll.style.visibility = "visible";

    setTimeout(()=>{
        enroll.style.visibility = "hidden";
    },1500);
}