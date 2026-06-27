function showMessage(){

    alert("Welcome to Camera World!");

    document.getElementById("cameras").scrollIntoView({
        behavior:"smooth"
    });

}

// Home Button
function goHome(){

    document.querySelector(".hero").scrollIntoView({
        behavior:"smooth"
    });

}

// Cameras Button
function goCameras(){

    document.getElementById("cameras").scrollIntoView({
        behavior:"smooth"
    });

}

// Contact Button
function goContact(){

    document.getElementById("contact").scrollIntoView({
        behavior:"smooth"
    });

}


//Gallery Button
function goGallery(){

	document.getElementById("gallery").scrollIntoView({
		behavior:"smooth"
	});

}

// Camera Details
function showCamera(type){

    const image=document.getElementById("cameraImage");
    const title=document.getElementById("cameraTitle");
    const description=document.getElementById("cameraDescription");

    if(type==="dslr"){

        image.src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800";
        title.textContent="DSLR Camera";
        description.textContent="A DSLR camera offers excellent image quality, interchangeable lenses, manual controls, and is ideal for professional photography.";

    }

    else if(type==="mirrorless"){

        image.src="https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=800";
        title.textContent="Mirrorless Camera";
        description.textContent="Mirrorless cameras are lightweight, fast, and provide outstanding autofocus and video performance.";

    }

    else{

        image.src="instant camera.jpg";
        title.textContent="Instant Camera";
        description.textContent="Instant cameras print photos immediately after taking them, making them fun for parties and travel.";

    }

    document.querySelector(".camera-info").scrollIntoView({
        behavior:"smooth"
    });

}

// Contact Buttons
function sendEmail(){

    window.open(
        "mailto:cameraworld@email.com?subject=Inquiry about Camera World"
    );

}

function callUs(){

    alert("Call us at:\n\n+63 912 345 6789");

}

// Fade Animation
const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

});

cards.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateY(50px)";

    card.style.transition="0.8s";

    observer.observe(card);

});